import {
    TokenType,
    type TextStyleToken,
    type Token,
    type TextToken,
    type InlineCodeToken,
    type CodeBlockToken,
    type LinkToken,
    type GlobalMentionToken,
    type UserMentionToken,
    type RoleMentionToken,
    type ChannelMentionToken,
    type CustomEmojiToken,
    type TimestampToken
} from "./Token.js";

import { Tokenizer } from "./Tokenizer.js";
import { Timestamp } from "./Timestamp.js";

import type { ArchiveCache } from "../Data/ArchiveCache.js";

export class Formatter {
    constructor(
        private readonly cache: ArchiveCache
    ) { }

    public format(content: string): DocumentFragment {
        const fragment = document.createDocumentFragment();
        const stack: HTMLElement[] = [];

        const tokenizer = new Tokenizer(content);
        const tokens = tokenizer.tokenize();

        for (const token of tokens) {
            if (this.isContainerToken(token)) {
                if (token.opening) {
                    const element = this.formatToken(token);
                    this.appendElement(element, fragment, stack);
                    stack.push(element as HTMLElement);
                } else {
                    stack.pop();
                }

                continue;
            }

            this.appendElement(this.formatToken(token), fragment, stack);
        }

        return fragment;
    }

    private formatToken(token: Token) {
        switch (token.type) {
            case TokenType.Text:
                return this.formatText(token);

            case TokenType.Bold:
                return this.formatBold();

            case TokenType.Italic:
                return this.formatItalic();

            case TokenType.Underline:
                return this.formatUnderline();

            case TokenType.Strikethrough:
                return this.formatStrikethrough();

            case TokenType.Spoiler:
                return this.formatSpoiler();

            case TokenType.InlineCode:
                return this.formatInlineCode(token);

            case TokenType.CodeBlock:
                return this.formatCodeBlock(token);

            case TokenType.Link:
                return this.formatLink(token);

            case TokenType.GlobalMention:
                return this.formatGlobalMention(token);

            case TokenType.UserMention:
                return this.formatUserMention(token);

            case TokenType.RoleMention:
                return this.formatRoleMention(token);

            case TokenType.ChannelMention:
                return this.formatChannelMention(token);

            case TokenType.CustomEmoji:
                return this.formatCustomEmoji(token);

            case TokenType.Timestamp:
                return this.formatTimestamp(token);

            case TokenType.Newline:
                return this.formatNewline();
        }
    }

    private formatText(token: TextToken): HTMLSpanElement {
        const spanElement = document.createElement("span");
        spanElement.textContent = token.value;
        return spanElement;
    }

    private formatBold(): HTMLElement {
        return document.createElement("strong");
    }

    private formatItalic(): HTMLElement {
        return document.createElement("em");
    }

    private formatUnderline(): HTMLElement {
        return document.createElement("u");
    }

    private formatStrikethrough(): HTMLElement {
        return document.createElement("s");
    }

    private formatSpoiler(): HTMLSpanElement {
        const spoilerElement = document.createElement("span");
        spoilerElement.className = "spoiler";

        spoilerElement.addEventListener("click", () => {
            spoilerElement.classList.add("revealed");
        }, { once: true });

        return spoilerElement;
    }

    private formatInlineCode(token: InlineCodeToken): HTMLElement {
        const codeElement = document.createElement("code");
        codeElement.textContent = token.value;
        return codeElement;
    }

    private formatCodeBlock(token: CodeBlockToken): HTMLPreElement {
        const preElement = document.createElement("pre");
        const codeElement = document.createElement("code");
        codeElement.className = `hljs${token.language ? ` ${token.language}` : ""}`;
        codeElement.textContent = token.value.trim() ? token.value : token.language;
        preElement.append(codeElement);
        return preElement;
    }

    private formatLink(token: LinkToken): HTMLAnchorElement {
        const aElement = document.createElement("a");
        const spanElement = document.createElement("span");

        const url = new URL(token.url);

        if (url.protocol !== "http:" && url.protocol !== "https:")
            return aElement;

        aElement.href = url.href;
        aElement.target = "_blank";
        aElement.rel = "noopener noreferrer";

        spanElement.textContent = token.value;
        aElement.append(spanElement);

        return aElement;
    }

    private formatGlobalMention(token: GlobalMentionToken): HTMLSpanElement {
        const spanElement = document.createElement("span");
        spanElement.className = "mention global";
        spanElement.textContent = token.value;
        return spanElement;
    }

    private formatUserMention(token: UserMentionToken): HTMLSpanElement {
        const spanElement = document.createElement("span");
        const memberUsername = this.cache.members.get(token.id)?.username ?? "unknown user";
        spanElement.className = "mention";
        spanElement.textContent = `@${memberUsername}`;
        return spanElement;
    }

    private formatRoleMention(token: RoleMentionToken): HTMLSpanElement {
        const spanElement = document.createElement("span");
        const roleName = this.cache.roles.get(token.id)?.name ?? "unknown role";
        spanElement.className = "mention";
        spanElement.textContent = `@${roleName}`;
        return spanElement;
    }

    private formatChannelMention(token: ChannelMentionToken): HTMLSpanElement {
        const spanElement = document.createElement("span");
        const channelName = this.cache.getChannel(token.id)?.name ?? "unknown channel";
        spanElement.className = "mention";
        spanElement.textContent = `#${channelName}`;
        return spanElement;
    }

    private formatCustomEmoji(token: CustomEmojiToken): HTMLImageElement {
        const imgElement = document.createElement("img");
        imgElement.className = "custom-emoji";
        imgElement.alt = `:${token.name}:`;
        imgElement.src = this.cache.getEmoji(token.id)?.image_url ?? "";
        return imgElement;
    }

    private formatTimestamp(token: TimestampToken): HTMLTimeElement {
        const timeElement = document.createElement("time");
        timeElement.dateTime = new Date(token.timestamp * 1_000).toISOString();
        timeElement.textContent = Timestamp[token.style ?? "f"](token.timestamp);
        return timeElement;
    }

    private formatNewline(): HTMLBRElement {
        return document.createElement("br");
    }

    private isContainerToken(token: Token): token is TextStyleToken {
        return token.type === TokenType.Bold
            || token.type === TokenType.Italic
            || token.type === TokenType.Underline
            || token.type === TokenType.Strikethrough
            || token.type === TokenType.Spoiler;
    }

    private appendElement(element: Node, parent: ParentNode, stack: HTMLElement[]): void {
        const currentParent = stack.at(-1);
        
        if (currentParent)
            currentParent.append(element);
        else
            parent.append(element);
    }
}
