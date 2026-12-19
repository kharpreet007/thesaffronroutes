# Saffron Routes: content plan

**See places. Meet cultures. Find stories.**

An independent travel and culture journal exploring destinations, people, places, design, food and experiences around the world.

Explore the world through experiences, not just sightseeing. The bird in the logo stands for curiosity and freedom. Temples and spirituality are one part of the world to explore, not the whole identity.

## Three content themes

The six original pillars are grouped into three themes. These are also the story categories on the site (`pillars` in `src/config/site.ts`), and each has its own picture on the home page (`public/images/themes/`).

| Theme | Combines | Covers | Example idea |
| --- | --- | --- | --- |
| Destinations & Culture | The Destination Edit + Local Culture | Cities, villages, countries, neighbourhoods, underrated destinations, plus food, traditions, people, markets and everyday experiences | 48 hours in Bangkok: where to go, eat and explore |
| Design & Experiences | Design & Heritage + The Experience Edit | Architecture, museums, old towns, art and crafts, plus cafes, stays, restaurants, shopping and unique things to do | The architecture that makes Jaipur so distinctive |
| Guides & Diaries | Travel Intelligence + Personal Travel Diaries | Itineraries, budgets, transport, planning, mistakes and useful tips, plus your experiences, observations and stories | How much does a 5-day Vietnam trip actually cost? |

The example ideas are prompts for future writing, not published articles.

## Vrindavan as a contemporary destination

Vrindavan is covered as a living town, not only a spiritual one. Five "edits" appear on its page (`editions` in `src/content/places/vrindavan.md`):

1. **The city edit**: "Exploring the streets of Vrindavan." City life, architecture and everyday scenes.
2. **The food edit**: "What to eat when in Vrindavan." Local food, cafes and markets.
3. **The architecture edit**: "A closer look at Vrindavan's architecture." Design, craftsmanship and heritage.
4. **The local life edit**: "A day around the Yamuna ghats." People, surroundings and local culture.
5. **The diary edit**: "My 48 hours in Vrindavan." Personal experience and discoveries.

Each card shows "Coming soon" until you publish the story and add `story: <story-file-name>` to the edition, which turns it into a link.

## What social media should feel like

An independent editorial publication, not the traditional travel-influencer look.

- **Editorial covers**: strong typography, clean layouts, beautiful photography.
- **Documentary storytelling**: authentic people, places and details.
- **Useful guides**: maps, recommendations, itineraries, practical information.
- **Visual diaries**: personal photographs, moments and observations.

## Distribution

| Platform | Primary purpose |
| --- | --- |
| Instagram | Discovery, visual stories and short videos |
| YouTube | Destination documentaries and travel diaries |
| Website | Detailed destination guides, articles and photo essays |
| Pinterest | Travel inspiration and evergreen guides |

One trip becomes a long-form vlog, short videos, a photo essay and a useful article. Instagram and the website are live; YouTube and Pinterest show "Coming soon" on the Collaborate page until their links are added to `platforms` in `src/config/site.ts`.
