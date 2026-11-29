---
title: Freeze, Skills Section With Lists
---

::two-columns
  :::column
  ---
  ui:
    root: '[&_h1:not(:first-child)]:!mt-3'
  ---
    ::::div{.flex.flex-wrap.gap-x-4}
      :::::u-button
      ---
      color: neutral
      icon: i-lucide-file-text
      label: View Page
      to: /
      variant: link
      class: p-0
      ---
      :::::

      :::::u-button
      ---
      color: neutral
      icon: i-lucide-download
      label: Download File
      to: /example.pdf
      variant: link
      download: true
      external: true
      class: p-0
      ---
      :::::
    ::::

  # Example Heading

  *An italic line*

  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat, duis aute irure dolor.

  Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum, sed ut perspiciatis unde omnis.
  :::

  :::column{gap="lg"}
    ::::u-avatar
    ---
    alt: Example
    src: https://i.pravatar.cc/112
    class: size-28
    ---
    ::::

    ::::skills-section{title="Skills"}
      :::::skill-item{title="Software"}
      - One
      - Two
      - Three
      :::::

      :::::skill-item{title="Languages"}
      - English
      - Spanish
      :::::
    ::::
  :::
::
