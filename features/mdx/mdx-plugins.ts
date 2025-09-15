import type { PlugglableList } from 'unified';
import rehypeShiki from '@shikijs/rehype';
import {
    transformerNotationHighlight,
} from "@shikijs/transformers";

const shikiPlugin = [
    rehypeShiki,
    {
        theme: "github-dark",
        transformers: [transformerNotationHighlight()],
    }
] satisfies PlugglableList[number];

export const rehypePlugin = [shikiPlugin] satisfies PlugglableList