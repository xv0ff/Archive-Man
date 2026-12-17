/** Possible types for a content token. */
export enum TokenType {
    Text,
    Bold,
    Italic,
    Underline,
    Strikethrough,
    Spoiler,
    InlineCode,
    CodeBlock,
    Link,
    GlobalMention,
    UserMention,
    RoleMention,
    ChannelMention,
    CustomEmoji,
    Timestamp,
    Newline
}

/** Represents any supported piece of formatted content. */
export type Token =
    | TextToken
    | BoldToken
    | ItalicToken
    | UnderlineToken
    | StrikethroughToken
    | SpoilerToken
    | InlineCodeToken
    | CodeBlockToken
    | LinkToken
    | GlobalMentionToken
    | UserMentionToken
    | RoleMentionToken
    | ChannelMentionToken
    | CustomEmojiToken
    | TimestampToken
    | NewlineToken;

/** A token representing inline text styling. */
export type TextStyleToken =
    | BoldToken
    | ItalicToken
    | UnderlineToken
    | StrikethroughToken
    | SpoilerToken

/** A token representing inline or block code. */
export type CodeToken =
    | InlineCodeToken
    | CodeBlockToken

/** A token representing a semantic Discord entity or reference. */
export type EntityToken =
    | LinkToken
    | GlobalMentionToken
    | UserMentionToken
    | RoleMentionToken
    | ChannelMentionToken
    | CustomEmojiToken
    | TimestampToken

/** A token containing plain text. */
export interface TextToken {
    type: TokenType.Text;
    value: string;
}

/** A token marking the opening or closing of bold formatting. */
export interface BoldToken {
    type: TokenType.Bold;
    opening: boolean;
}

/** A token marking the opening or closing of italic formatting. */
export interface ItalicToken {
    type: TokenType.Italic;
    opening: boolean;
}

/** A token marking the opening or closing of underline formatting. */
export interface UnderlineToken {
    type: TokenType.Underline;
    opening: boolean;
}

/** A token marking the opening or closing of strikethrough formatting. */
export interface StrikethroughToken {
    type: TokenType.Strikethrough;
    opening: boolean;
}

/** A token marking the opening or closing of spoiler formatting. */
export interface SpoilerToken {
    type: TokenType.Spoiler;
    opening: boolean;
}

/** A token containing inline code. */
export interface InlineCodeToken {
    type: TokenType.InlineCode;
    value: string;
}

/** A token containing a fenced code block. */
export interface CodeBlockToken {
    type: TokenType.CodeBlock;
    language: string | null;
    value: string;
}

/** A token containing a link and its destination URL. */
export interface LinkToken {
    type: TokenType.Link;
    value: string;
    url: string;
}

/** A token representing a global mention such as `@everyone` or `@here`. */
export interface GlobalMentionToken {
    type: TokenType.GlobalMention;
    value: string;
}

/** A token representing a user mention. */
export interface UserMentionToken {
    type: TokenType.UserMention;
    id: string;
}

/** A token representing a role mention. */
export interface RoleMentionToken {
    type: TokenType.RoleMention;
    id: string;
}

/** A token representing a channel mention. */
export interface ChannelMentionToken {
    type: TokenType.ChannelMention;
    id: string;
}

/** A token representing a custom emoji. */
export interface CustomEmojiToken {
    type: TokenType.CustomEmoji;
    name: string;
    id: string;
    animated: boolean;
}

/** A supported Discord timestamp style. */
export type TimestampStyle = "t" | "T" | "d" | "D" | "f" | "F" | "R";

/** A token representing a Discord timestamp. */
export interface TimestampToken {
    type: TokenType.Timestamp;
    timestamp: number;
    style: TimestampStyle | null;
}

/** A token representing a line break. */
export interface NewlineToken {
    type: TokenType.Newline;
}
