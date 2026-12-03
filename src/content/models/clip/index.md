---
title: CLIP
summary: Learns a shared space for images and text from captioned web images, so you can search, label and compare images using plain language.
task: Image classification
aliases: [OpenCLIP]
papers:
  - name: CLIP
    title: Learning Transferable Visual Models From Natural Language Supervision
    org: OpenAI
    year: 2021
    url: https://arxiv.org/abs/2103.00020
    note: The original. An image encoder and a text encoder trained together with a contrastive (softmax) loss on 400M image–caption pairs.
  - name: SigLIP
    title: Sigmoid Loss for Language Image Pre-Training
    org: Google
    year: 2023
    url: https://arxiv.org/abs/2303.15343
    note: Swaps the softmax loss for a per-pair sigmoid loss, so it trains well with smaller batches.
  - name: MetaCLIP
    title: Demystifying CLIP Data
    org: Meta
    year: 2023
    url: https://arxiv.org/abs/2309.16671
    note: Same model as CLIP; the contribution is an open recipe for curating the training data.
  - name: SigLIP 2
    title: "SigLIP 2: Multilingual Vision-Language Encoders with Improved Semantic Understanding, Localization, and Dense Features"
    org: Google
    year: 2025
    url: https://arxiv.org/abs/2502.14786
    note: Multilingual, with extra training objectives that make its features better for localization and dense tasks.
---

CLIP trains an image encoder and a text encoder side by side so that a photo and its caption land close together in the same embedding space. Once trained, you can classify an image without any labelled examples: embed a handful of text prompts like "a photo of a dog" and pick the one closest to the image. The papers that followed mostly keep this two-tower recipe and change one ingredient at a time: Google's SigLIP changes the loss, Meta's MetaCLIP changes how the training data is collected, and SigLIP 2 adds languages and better local features.

## How the versions differ

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla. Vestibulum id ligula porta felis euismod semper. Cras mattis consectetur purus sit amet fermentum, nullam quis risus eget urna mollis ornare vel eu leo.

## When I reach for it

Maecenas sed diam eget risus varius blandit sit amet non magna. Aenean lacinia bibendum nulla sed consectetur. Curabitur blandit tempus porttitor, praesent commodo cursus magna, vel scelerisque nisl consectetur et. Etiam porta sem malesuada magna mollis euismod, donec sed odio dui.
