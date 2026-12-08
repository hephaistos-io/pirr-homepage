import type { GroupId } from './groups'

/**
 * One feature on the Features sheet: the default export of
 * app/features/<nn>-<slug>/feature.ts. Write "πr²" as is: it is set as the
 * wordmark wherever it appears.
 */
export type FeatureMeta = {
  /** Card heading, e.g. "Questions that don't block". */
  title: string
  /** Which section of the sheet it belongs to (app/features/groups.ts). */
  group: GroupId
  /** One line in red under the heading: the point of the feature. */
  lede: string
  /** The paragraph under the screenshot. */
  text: string
  /** Spec rows: [label, value]. */
  specs: [label: string, value: string][]
  /**
   * What the screenshot shows, read out to screen readers. Required when the
   * folder has a screenshot.* file; the build fails without it.
   */
  screenshotAlt?: string
}

export type Feature = FeatureMeta & {
  /** Folder name without its number prefix; how other pages refer to it. */
  slug: string
  /** A, B, C… in sheet order; never set by hand. */
  letter: string
  screenshot?: { src: string; width: number; height: number }
}
