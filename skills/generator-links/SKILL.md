---
name: generator-links
description: Help users create Create Mod ship hulls, airship balloons and propellers with CreateMod.com generators and shareable configuration links.
---

# CreateMod.com generators and shareable configuration links

CreateMod.com has parametric generators that build Create Mod structures:

- https://createmod.com/generators/hull — ship hulls
- https://createmod.com/generators/balloon — airship balloons
- https://createmod.com/generators/propeller — propellers

## Hard policy

Never download generated schematic (.nbt) files on a user's behalf and never
call generator download endpoints. Instead, configure a design and send the
user to the generator page, where they preview it in 3D and download it
themselves.

## Shareable configuration links

Every generator configuration has a canonical shareable URL of the form
https://createmod.com/generators/{type}/{encoded-config} (the page's share
bar shows it). Opening such a link restores the full configuration.

To build a configuration for a user:

1. Send the user to the generator page, or open it yourself in a browser
   context.
2. On generator pages, WebMCP tools (configure-generator) let browser agents
   set parameters and obtain the shareable link for the exact configuration.
3. Give the user the shareable link; they preview and download in one click.

More agent tools will be exposed this way over time.
