import { timeAgo } from "@utils/datetime";
import { render } from "preact";

interface Props {
    id: string;
    authorName: string;
    content: string;
    createdAt?: string | Date;
    updatedAt?: string | Date | null;
}

const formatReplyDate = (createdAt?: string | Date, updatedAt?: string | Date | null) => {
    const value = updatedAt ?? createdAt;

    if (!value) return "ahora";

    const date = value instanceof Date ? value : new Date(value);

    return Number.isNaN(date.getTime()) ? "ahora" : timeAgo(date);
};

const Component = ({ id, authorName, content, createdAt, updatedAt }: Props) => {
    return (
        <div
            id={id}
            className="reply bg-muted flex w-full scroll-m-(--space-y) flex-col items-start justify-start">
            <div className="reply-header text-normal text-muted-foreground w-full px-4 pt-3 pb-2 font-light select-none">
                <strong className="font-semibold">{authorName}</strong>&nbsp;
                <span>{formatReplyDate(createdAt, updatedAt)}</span>
            </div>
            <p className="reply-content text-normal w-full px-4 pb-3 text-justify whitespace-pre-line">
                {content}
            </p>
        </div>
    );
};

export const mount = ({ id, authorName, content, createdAt, updatedAt }: Props) => {
    const wrapper = document.createElement("template");

    render(
        <Component
            id={id}
            authorName={authorName}
            content={content}
            createdAt={createdAt}
            updatedAt={updatedAt}
        />,
        wrapper
    );
    return wrapper.children[0] as HTMLElement;
};

export default Component;
