import { Database } from "../../../database.types";

export const PKG_TIER = {
    HARMONY: 'harmony',
    LEGACY: 'legacy'
} as const;

export type PkgTierType = Database['public']['Enums']['package_tier_status'];

export const PACKAGES = {
    harmony: {
        id: 'harmony',
        name: 'Harmony',
        description: 'The complete memorial song',
        price: 399,
        turnaroundHours: 72,
        maxRevisions: 2,
        stripePriceId: process.env.NEXT_PUBLIC_STRIPE_HARMONY_PRICE_ID!,
        features: [
            'Custom AI-generated memorial song',
            'Two rounds of lyric revisions',
            'Single-photo video with scrolling lyrics',
            'Social media versions (square + story)'
        ]
    },

    legacy: {
        id: 'legacy',
        name: 'Legacy',
        description: 'Their full story, beautifully told',
        price: 599,
        turnaroundHours: 96,
        maxRevisions: 3,
        stripePriceId: process.env.NEXT_PUBLIC_STRIPE_LEGACY_PRICE_ID!,
        features: [
            'Everything in Harmony',
            'Multi-photo slideshow video',
            'Two rounds of video revisions',
            'Social media versions of all videos'
        ]
    }
};
