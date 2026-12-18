import {
    TokenType,
    type Token,
    type TextToken,
    type BoldToken,
    type ItalicToken,
    type UnderlineToken,
    type StrikethroughToken,
    type SpoilerToken,
    type InlineCodeToken,
    type CodeBlockToken,
    type LinkToken,
    type GlobalMentionToken,
    type UserMentionToken,
    type RoleMentionToken,
    type ChannelMentionToken,
    type CustomEmojiToken,
    type TimestampStyle,
    type TimestampToken,
    type NewlineToken
} from "./Token.js";

export class Tokenizer {
    private position = 0;

    private bold = false;
    private italic = false;
    private underline = false;
    private strikethrough = false;
    private spoiler = false;

    private readonly TOKENIZERS = Object.entries({
        "```": this.tokenizeCodeBlock.bind(this),
        "`": this.tokenizeInlineCode.bind(this),
        "**": this.tokenizeBold.bind(this),
        "__": this.tokenizeUnderline.bind(this),
        "~~": this.tokenizeStrikethrough.bind(this),
        "||": this.tokenizeSpoiler.bind(this),
        "*": this.tokenizeItalic.bind(this),
        "_": this.tokenizeItalic.bind(this),
        "[": this.tokenizeLink.bind(this),
        "https://": this.tokenizeAutoLink.bind(this),
        "http://": this.tokenizeAutoLink.bind(this),
        "<@&": this.tokenizeRoleMention.bind(this),
        "<@": this.tokenizeUserMention.bind(this),
        "<#": this.tokenizeChannelMention.bind(this),
        "@everyone": this.tokenizeGlobalMention.bind(this),
        "@here": this.tokenizeGlobalMention.bind(this),
        "<a:": this.tokenizeCustomEmoji.bind(this),
        "<:": this.tokenizeCustomEmoji.bind(this),
        "<t:": this.tokenizeTimestamp.bind(this),
        "\\": this.tokenizeEscape.bind(this),
        "\n": this.tokenizeNewline.bind(this)
    });

    constructor(private readonly input: string) { }

    public tokenize(): Token[] {
        const tokens = [];

        while (!this.isAtEnd())
            tokens.push(this.tokenizeNext());

        return tokens;
    }

    private tokenizeNext(): Token {
        for (const [token, tokenizer] of this.TOKENIZERS) {
            if (this.match(token))
                return tokenizer();
        }

        return this.tokenizeText();
    }

    private tokenizeText(): TextToken {
        const start = this.position;

        while (!this.isAtEnd() && !this.TOKENIZERS.some(([token]) => this.match(token)))
            this.position++;

        return {
            type: TokenType.Text,
            value: this.input.slice(start, this.position)
        };
    }

    private tokenizeBold(): TextToken | BoldToken {
        return this.tokenizeContainer<BoldToken>(
            "**",
            () => this.bold,
            (value) => this.bold = value,
            (opening) => ({ type: TokenType.Bold, opening })
        );
    }

    private tokenizeItalic(): TextToken | ItalicToken {
        return this.tokenizeContainer<ItalicToken>(
            this.peek(),
            () => this.italic,
            (value) => this.italic = value,
            (opening) => ({ type: TokenType.Italic, opening })
        );
    }

    private tokenizeUnderline(): TextToken | UnderlineToken {
        return this.tokenizeContainer<UnderlineToken>(
            "__",
            () => this.underline,
            (value) => this.underline = value,
            (opening) => ({ type: TokenType.Underline, opening })
        );
    }

    private tokenizeStrikethrough(): TextToken | StrikethroughToken {
        return this.tokenizeContainer<StrikethroughToken>(
            "~~",
            () => this.strikethrough,
            (value) => this.strikethrough = value,
            (opening) => ({ type: TokenType.Strikethrough, opening })
        );
    }

    private tokenizeSpoiler(): TextToken | SpoilerToken {
        return this.tokenizeContainer<SpoilerToken>(
            "||",
            () => this.spoiler,
            (value) => this.spoiler = value,
            (opening) => ({ type: TokenType.Spoiler, opening })
        );
    }

    private tokenizeInlineCode(): TextToken | InlineCodeToken {
        this.position++;

        const start = this.position;
        const end = this.findDelimiter("`");

        if (end === -1)
            return this.tokenizeLiteral(start - 1);

        this.position = end + 1;

        return {
            type: TokenType.InlineCode,
            value: this.input.slice(start, end)
        };
    }

    private tokenizeCodeBlock(): TextToken | CodeBlockToken {
        this.position += 3;

        const start = this.position;
        const end = this.findDelimiter("```");

        if (end === -1)
            return this.tokenizeLiteral(start - 3);

        const content = this.input.slice(start, end);
        const newline = content.indexOf("\n");

        this.position = end + 3;

        if (newline === -1) {
            return {
                type: TokenType.CodeBlock,
                language: null,
                value: content
            };
        }

        if (content.startsWith("\n")) {
            return {
                type: TokenType.CodeBlock,
                language: null,
                value: content.slice(1)
            };
        }

        return {
            type: TokenType.CodeBlock,
            language: content.slice(0, newline),
            value: content.slice(newline + 1)
        };
    }

    private tokenizeLink(): TextToken | LinkToken {
        this.position++;

        const start = this.position;
        const close = this.findMatchingDelimiter("[", "]");

        if (close === -1 || !this.input.startsWith("](", close))
            return this.tokenizeLiteral(start - 1);

        const urlStart = (this.position = close + 2);
        const end = this.findMatchingDelimiter("(", ")");

        if (end === -1)
            return this.tokenizeLiteral(start - 1);

        this.position = end + 1;

        return {
            type: TokenType.Link,
            value: this.input.slice(start, close),
            url: this.input.slice(urlStart, end)
        };
    }

    private tokenizeAutoLink(): LinkToken {
        const start = this.position;

        while (!this.isAtEnd() && !/\s/.test(this.peek()))
            this.position++;

        const value = this.input.slice(start, this.position);
        const url = value.replace(/[.,!?;:]+$/, "");

        this.position = start + url.length;

        return {
            type: TokenType.Link,
            value: url,
            url
        }
    }

    private tokenizeGlobalMention(): TextToken | GlobalMentionToken {
        const value = this.match("@everyone") ? "@everyone" : "@here";

        this.position += value.length;

        return {
            type: TokenType.GlobalMention,
            value
        };
    }

    private tokenizeUserMention(): TextToken | UserMentionToken {
        const offset = this.peek() === "!" ? 1 : 0;
        const start = (this.position += 2 + offset);
        const end = this.findDelimiter(">");

        if (end === -1)
            return this.tokenizeLiteral(start - 2 - offset);

        this.position = end + 1;

        return {
            type: TokenType.UserMention,
            id: this.input.slice(start, end)
        };
    }

    private tokenizeRoleMention(): TextToken | RoleMentionToken {
        this.position += 3;

        const start = this.position;
        const end = this.findDelimiter(">");

        if (end === -1)
            return this.tokenizeLiteral(start - 3);

        this.position = end + 1;

        return {
            type: TokenType.RoleMention,
            id: this.input.slice(start, end)
        };
    }

    private tokenizeChannelMention(): TextToken | ChannelMentionToken {
        this.position += 2;

        const start = this.position;
        const end = this.findDelimiter(">");

        if (end === -1)
            return this.tokenizeLiteral(start - 2);

        this.position = end + 1;

        return {
            type: TokenType.ChannelMention,
            id: this.input.slice(start, end)
        };
    }

    private tokenizeCustomEmoji(): TextToken | CustomEmojiToken {
        const animated = this.match("<a:");
        const offset = animated ? 3 : 2;
        const start = (this.position += offset);
        const end = this.findDelimiter(">");

        if (end === -1)
            return this.tokenizeLiteral(start - offset);

        const separator = this.findDelimiter(":", start);

        if (separator === -1 || separator >= end)
            return this.tokenizeLiteral(start - offset);

        this.position = end + 1;

        return {
            type: TokenType.CustomEmoji,
            name: this.input.slice(start, separator),
            id: this.input.slice(separator + 1, end),
            animated
        };
    }

    private tokenizeTimestamp(): TextToken | TimestampToken {
        this.position += 3;

        const start = this.position;
        const end = this.findDelimiter(">");

        if (end === -1)
            return this.tokenizeLiteral(start - 3);

        const value = this.input.slice(start, end);
        const [timestamp, style] = value.split(":");

        if (!/^\d+$/.test(timestamp) || (style !== undefined && !/^[tTdDfFR]$/.test(style)))
            return this.tokenizeLiteral(start - 3);

        this.position = end + 1;

        return {
            type: TokenType.Timestamp,
            timestamp: Number(timestamp),
            style: style as TimestampStyle ?? null
        };
    }

    private tokenizeEscape(): TextToken {
        const escaped = "\\*_~`[]<>";

        if (!escaped.includes(this.peek(1)))
            return this.tokenizeLiteral(this.position++);

        this.position += 2;

        return {
            type: TokenType.Text,
            value: this.peek(-1)
        };
    }

    private tokenizeNewline(): NewlineToken {
        this.position++;

        return {
            type: TokenType.Newline
        };
    }

    private tokenizeLiteral(start: number): TextToken {
        return {
            type: TokenType.Text,
            value: this.input.slice(start, this.position)
        }
    }

    private tokenizeContainer<T extends Token>(
        delimiter: string,
        getState: () => boolean,
        setState: (value: boolean) => void,
        createToken: (opening: boolean) => T
    ): TextToken | T {
        this.position += delimiter.length;

        if (!getState() && this.findDelimiter(delimiter) === -1)
            return this.tokenizeLiteral(this.position - delimiter.length);

        const opening = !getState();
        setState(opening);
        return createToken(opening);
    }

    private findDelimiter(delimiter: string, start = this.position): number {
        return this.input.indexOf(delimiter, start);
    }

    private findMatchingDelimiter(open: string, close: string, start = this.position): number {
        let depth = 0;
        let position = start;

        while (position < this.input.length) {
            if (this.input.startsWith(open, position)) {
                depth++;
                position += open.length;
                continue;
            }

            if (this.input.startsWith(close, position)) {
                if (depth === 0)
                    return position;

                depth--;
                position += close.length;
                continue;
            }

            position++;
        }

        return -1;
    }

    private isAtEnd(): boolean {
        return this.position >= this.input.length;
    }

    private match(string: string): boolean {
        return this.input.startsWith(string, this.position);
    }

    private peek(offset = 0): string {
        return this.input[this.position + offset];
    }
}
