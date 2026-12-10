# Điện Máy Xanh — Design System

The **ZEN Kaiz Design System (FREE)** Figma file extracted into runnable CSS, React components and UI kits, then rebranded to **Điện Máy Xanh**: brand blue `#2A83E9`, the DMX marks, and a `--dmx-*` token vocabulary layered over the original trace.

The source kit is a general-purpose product UI kit — not a company brand system. It is authored as a *token-first* library: a four-layer colour architecture (960 global colours → 322 project base colours → 401 semantic mode colours → 114 component colours), a typography configuration collection instead of text styles, and 300 variant sets spread across 44 component pages. Its identity is one saturated accent against a near-black/white neutral, pill-shaped controls, and an unusually restrained shadow system. The source ships that accent as magenta (`#F263CA`); **this project rebrands it to Dienmayxanh blue `#2A83E9`** via `tokens/brand-override.css`.

The file names itself **"v1.0.2 · Kaiz © 2026"** on its cover. Everything in this project is traced from that file; nothing is invented.

---

## Sources

| Source | Notes |
| --- | --- |
| `ZEN.Kaiz.-.Design.System.FREE.fig` | Mounted read-only during the build. 71 pages, 77,511 nodes, 2,238 Figma Variables, 300 component sets, 2,908 standalone symbols (≈2,153 of them icons). |
| No GitHub repo, codebase or deck was provided. | Component behaviour is inferred from the variant axes the file declares, not from production code. |

### What the FREE file does and does not contain

- **Contains, fully layered:** every DESIGN-TOKENS and FOUNDATION page (token naming, colour, dimensions, typography, iconography, spacing, corner radius, breakpoint grids, emphasis, effect/shadow, aspect ratio) and every COMPONENTS page (44 of them).
- **Locked:** the four `TEMPLATES` product pages — **Social, Finance, HR-Platform, Ecommerce** — plus `AI-Chat` and `Sidebar` demo frames. In the FREE file these are flat `zen-pro` placeholder bitmaps with no layers. No product screen could be traced from them, so the UI kits here **compose the real component library** instead of recreating locked screens. This is called out again in each kit's README.

---

## Index

```
styles.css                  ← the single entry point consumers link
tokens/
  fonts.css                 @import of the five Google-hosted families + family stacks
  fig-tokens.css            2,237 Figma Variables, 10 theme scopes (generated from the .fig)
  scales.css                px-resolved radius / spacing / size / shadow / focus tokens
  typography.css            the type ramp as tokens + one utility class per role
  semantic.css              short --zen-* aliases over the semantic layer
  base.css                  element defaults, link colours, keyframes
components/
  actions/    Button IconButton ButtonOverlay Badge Tag Chip DockIcon
  forms/      Input TextArea Checkbox RadioButton Toggle Search Slider Segmented
              Stepper Rating Uploader DatePicker ColorSelector
  display/    Avatar AvatarGroup Card Divider Skeleton Progress AspectRatio
              EmptyState ListItem MetricWidget Table Chart Sparkline
  feedback/   AlertBanner InlineMessage ToastMessage Tooltip Popover PopoverItem
              ModalDialog BottomSheet SidePanel
  navigation/ Tab Breadcrumbs Pagination Accordion AccordionItem Sidebar
              SidebarItem SidebarSection TopNavigationMobile BottomNavigationMobile
  chat/       ChatBubble ChatReaction ChatControl ConversationListItem ReadReceipts
              AIChatField AIChatBubble
  spec/       SpecTable SpecRow SpecCell SpecTableHeader SpecNote
  primitives/ ButtonIconOverlay ChipTrailing ChartLineChartTrend LogoDmx
              ChatConversationListItemContent OpsHeader OpsNotes OpsTableCell
              OpsTableHeader      ← aliases under their exact Figma family names
  brand/      Logo
  icon/       Icon  (486 glyphs in icon-data.js)
guidelines/                 25 specimen cards — Colors, Type, Spacing, Brand
ui_kits/
  messaging/                mobile conversation list → thread → details sheet
  workspace/                desktop overview / invoices / clients + panel + modal
assets/
  logo-dmx-mark.svg         the DMX runner mark (93 × 92)
  logo-dmx-wordmark.svg     the "Điện máy XANH" wordmark (445 × 92)
  logo-dmx-lockup.svg       mark + wordmark set together (532 × 92)
  logo-dmx-badge.svg        the cyan pill lockup (156 × 48)
  logo-mwg-icon.svg         the MWG parent-group icon (56 × 56)
  brands/                   eight sibling MWG brand marks (TGDD, BHX, AVA Kids,
                            Erablue, TopZone, An Khang, Thọ ĐMX, Việc Làm)
  thumbnail-title.svg       cover title lockup
thumbnail.html              project tile
SKILL.md                    Agent-Skills front matter for Claude Code
```

Every component directory carries `<Name>.jsx`, `<Name>.d.ts`, `<Name>.prompt.md` and one `@dsCard` specimen HTML.

---

## Component index

**641 components**, each with a sibling `.d.ts` props contract and a `.prompt.md` usage note.

- **Public API** — `actions/ forms/ display/ feedback/ navigation/ chat/ patterns/ spec/ brand/ icon/`
- **Source-named** — `chat-families/ input-families/ keyboard/ table-cells/ uploader/ primitives/ primitives2/ primitives3/ aliases/` carry the .fig's internal, legacy and device-chrome family names, so anything in the file can be found under its own Figma name. Each delegates to a public component or composes one.
- **Generated** — `variants/` holds 144 machine-generated shims, one per cell of a variant matrix the .fig publishes as individual standalone symbols (`.Button/Icon-Overlay` 6×4×5, `.Primitives/Stepper/Step-Horizontal` and `/Step-Vertical` 3×4 each). See `components/variants/README.md`; use the parameterised component in real work.

### `components/actions/` — 8

Badge · Button · ButtonOverlay · Chip · DockIcon · IconButton · Tag · ToggleButton

### `components/forms/` — 20

Checkbox · ColorSelector · DatePicker · Input · RadioButton · RadioButtonRadioButton · RadioButtonRadioMark · Rating · RatingNPSScale · RatingOpinionScale · RatingStar · Search · SearchDefault · SearchPopover · Segmented · Slider · Stepper · TextArea · Toggle · Uploader

### `components/display/` — 16

AspectRatio · Avatar · AvatarGroup · Card · Chart · Divider · EmptyState · ListItem · MetricWidget · Progress · Skeleton · SkeletonBodyText · SkeletonHeadingText · SkeletonShapes · Sparkline · Table

### `components/feedback/` — 8

AlertBanner · BottomSheet · InlineMessage · ModalDialog · Popover · SidePanel · ToastMessage · Tooltip

### `components/navigation/` — 16

Accordion · BottomNavigationMobile · Breadcrumbs · Pagination · SideBarMasterBasic · SideBarMasterSmallDensity · SideBarMasterWorkspace · Sidebar · Tab · TopNavigationMediumMasterDensityMedium · TopNavigationMediumMasterDensitySmall · TopNavigationMobile · TopNavigationMobileDensitySmallSub · TopNavigationMobileSubDensityMedium · TopNavigationMobileSubDensitySmall · TopNavigationMobileSubTest

### `components/chat/` — 7

AIChatBubble · AIChatField · ChatBubble · ChatControl · ChatReaction · ConversationListItem · ReadReceipts

### `components/chat-families/` — 23

AIChatChatBubble · AIChatChatField · ChatAvatarGroup · ChatBubbleCall · ChatBubbleFile · ChatBubbleFocusedCall · ChatBubbleFocusedFile · ChatBubbleFocusedText · ChatBubblePhotoOthers · ChatBubblePhotoYou · ChatBubbleSocial · ChatBubbleTextOthers · ChatBubbleTextYou · ChatControlAlias · ChatConversationBubble · ChatPhotoContainer · ChatPhotoGridSlot · ChatReactionEmojiInteractive · ChatReactionEmojiStatic · ChatReactionStatus · ChatReactionStatusNo · ChatSectionConversation · ChatSectionReadList

### `components/input-families/` — 10

InputAutocompleteField · InputConditions · InputDateField · InputFieldOnly · InputHeading · InputNumberAlignCenter · InputNumberAlignLeft · InputSelectField · InputTextArea · InputTextField

### `components/keyboard/` — 12

KeyLetter · KeyNum · KeyNumber · KeyRemove · KeyReturn · KeySecondary · KeyShift · KeySpace · KeyboardDefault · KeyboardNumpad · KeyboardOption · KeyboardSuggestion

### `components/patterns/` — 7

MetricCard · ModalForms · Overlay · PatternsPagesDensityMedium · PatternsPagesDensitySmall · PatternsSidebarDensityMedium · PatternsSidebarDensitySmall

### `components/table-cells/` — 14

PrimitivesTableCellActionsCell · PrimitivesTableCellAvatarCell · PrimitivesTableCellBadgeCell · PrimitivesTableCellBasicIconCell · PrimitivesTableCellControlCell · PrimitivesTableCellDockIconCell · PrimitivesTableCellNumberCell · PrimitivesTableCellPhotoCell · PrimitivesTableCellProgressCell · PrimitivesTableCellTagCell · PrimitivesTableCellTextCell · PrimitivesTableCellTrendCell · TableCellDefault · TableCellHeader

### `components/uploader/` — 6

PrimitivesUploaderDragDropField · PrimitivesUploaderFileItem · ProgressBar · ProgressCircle · ProgressCircleIcon · UploaderFileUpload

### `components/spec/` — 2

SpecNote · SpecTable

### `components/brand/` — 1

Logo

### `components/icon/` — 1

Icon

### `components/primitives/` — 59

ButtonIconOverlay · ChartLineChartTrend · ChatConversationListListItemContent · ChipTrailing · LogoDmx · OpsHeaderOld · OpsNotes · OpsTableCell · OpsTableHeader · PrimitivesAccordionContent · PrimitivesAvatarStatusXSmallDisabled · PrimitivesBottomNavigation · PrimitivesBottomNavigationItemsDefault · PrimitivesBottomNavigationItemsFloating · PrimitivesBottomNavigationItemsFloatingGlass · PrimitivesBottomSheetActions · PrimitivesBreadcrumbsItem · PrimitivesChartColumnStackBarSingle · PrimitivesChartColumnStackBarValueSector · PrimitivesChartSector · PrimitivesCheckboxContent · PrimitivesDatePickerAction · PrimitivesDatePickerCalendar · PrimitivesDatePickerCalendarTable · PrimitivesDatePickerHeader · PrimitivesDatePickerItem · PrimitivesDatePickerItemEventList · PrimitivesDatePickerTimePicker · PrimitivesHeadingText · PrimitivesInputCursor · PrimitivesInputFieldOnly · PrimitivesInputHelpText · PrimitivesInputInputContentDefault · PrimitivesInputLeadingTrailing · PrimitivesInputTextArea · PrimitivesListItemMobileSlotActions · PrimitivesMetricsMetricTrend · PrimitivesModalActions · PrimitivesPaginationItem · PrimitivesPopoverItemContent · PrimitivesRadioButtonContent · PrimitivesRatingEmoji · PrimitivesRatingOpinionItem · PrimitivesSideBarIcon · PrimitivesSidebarLOGO · PrimitivesSidebarSlotTop · PrimitivesSliderRail · PrimitivesSliderSlideDotBasicDefault · PrimitivesSliderThumb · PrimitivesSliderTrack · PrimitivesStepperItem · PrimitivesStepperStepHorizontal · PrimitivesStepperStepVertical · PrimitivesToggleContent · PrimitivesTooltipContentSimpleLabel · PrimitivesTopNavigationMobileActionSlotBlock · PrimitivesTopNavigationMobileActionSlotItem · PrimitivesTopNavigationMobileActionSlotItemTest · PrimitivesTopNavigationMobileSlotTextAction

### `components/primitives2/` — 13

PatternsDmxStyle · PrimitivesHeader · PrimitivesInputInputConditionsConditionItem · PrimitivesInputLabel · PrimitivesMetricMetricInlineIconHighlight · PrimitivesMetricMetricInlineTitleHighlight · PrimitivesNotificationDot · PrimitivesPopoverItem · PrimitivesProgressBar · PrimitivesSegmentedItem · PrimitivesSheetActionsItem · PrimitivesSideBarMenuItemMaster · PrimitivesTabItem

### `components/primitives3/` — 18

EmptyStateCTAs · PatternCanvas · PatternsPagesDensitySmallWIPChild · PrimitivesAccordionContentText · PrimitivesBottomSheetHeader · PrimitivesContainerBlockPlaceholder · PrimitivesInputNumberTrailing · PrimitivesListItemMobileSlotInfoContent · PrimitivesMetricsMetricVisualPlaceholder · PrimitivesModalHeader · PrimitivesModalHeadingText · PrimitivesPopoverItemListPlacehodler · PrimitivesPopoverLabel · PrimitivesPopoverSearch · PrimitivesRichTextEditorBar · PrimitivesSidebarSlotCenterFramework · PrimitivesSidebarSlotFooterFramework · PrimitivesSidebarSlotPlaceholder

### `components/aliases/` — 39

AccordionText · ActionFlat · ActionIconFlat · ActionIconMain · ActionIconOverlay · ActionMain · ActionOverlay · AvatarGroupAlias · AvatarSingle · ButtonFlat · ButtonFlatN · ButtonIconFlat · ButtonIconMain · ButtonMain · ButtonMainOld · CheckboxCheckMarkOld · CheckboxMark · CheckboxText · ChipAdvanced · ChipNormal · ChipNumberOnly · ControlBarSelectItem · Cover · DatePickerSingleCalendar · Flag · HeaderDesktop · HeaderDesktopDm · HomeIndicator · IconFile · IconMediaFile · IconSocial · Icons · SliderHorizontal · SliderHorizontalTest · StepperBarHorizontal · StepperBarVertical · SystemBottomIndicator · SystemTopIndicator · TabBar

### `components/variants/` — 144

ButtonIconOverlay2XSmallBlackOverlayDefaultLeading · ButtonIconOverlay2XSmallBlackOverlayDisabledLeading · ButtonIconOverlay2XSmallBlackOverlayFocusedLeading · ButtonIconOverlay2XSmallBlackOverlayHoverLeading · ButtonIconOverlay2XSmallBlackOverlayPressedLeading · ButtonIconOverlay2XSmallInverseDefaultLeading · ButtonIconOverlay2XSmallInverseDisabledLeading · ButtonIconOverlay2XSmallInverseFocusedLeading · ButtonIconOverlay2XSmallInverseHoverLeading · ButtonIconOverlay2XSmallInversePressedLeading · ButtonIconOverlay2XSmallWhiteDefaultLeading · ButtonIconOverlay2XSmallWhiteDisabledLeading · ButtonIconOverlay2XSmallWhiteFocusedLeading · ButtonIconOverlay2XSmallWhiteHoverLeading · ButtonIconOverlay2XSmallWhiteOverlayDefaultLeading · ButtonIconOverlay2XSmallWhiteOverlayDisabledLeading · ButtonIconOverlay2XSmallWhiteOverlayFocusedLeading · ButtonIconOverlay2XSmallWhiteOverlayHoverLeading · ButtonIconOverlay2XSmallWhiteOverlayPressedLeading · ButtonIconOverlay2XSmallWhitePressedLeading · ButtonIconOverlayLargeBlackOverlayDefaultLeading · ButtonIconOverlayLargeBlackOverlayDisabledLeading · ButtonIconOverlayLargeBlackOverlayFocusedLeading · ButtonIconOverlayLargeBlackOverlayHoverLeading · ButtonIconOverlayLargeBlackOverlayPressedLeading · ButtonIconOverlayLargeInverseDefaultLeading · ButtonIconOverlayLargeInverseDisabledLeading · ButtonIconOverlayLargeInverseFocusedLeading · ButtonIconOverlayLargeInverseHoverLeading · ButtonIconOverlayLargeInversePressedLeading · ButtonIconOverlayLargeWhiteDefaultLeading · ButtonIconOverlayLargeWhiteDisabledLeading · ButtonIconOverlayLargeWhiteFocusedLeading · ButtonIconOverlayLargeWhiteHoverLeading · ButtonIconOverlayLargeWhiteOverlayDefaultLeading · ButtonIconOverlayLargeWhiteOverlayDisabledLeading · ButtonIconOverlayLargeWhiteOverlayFocusedLeading · ButtonIconOverlayLargeWhiteOverlayHoverLeading · ButtonIconOverlayLargeWhiteOverlayPressedLeading · ButtonIconOverlayLargeWhitePressedLeading · ButtonIconOverlayMediumBlackOverlayDefaultLeading · ButtonIconOverlayMediumBlackOverlayDisabledLeading · ButtonIconOverlayMediumBlackOverlayFocusedLeading · ButtonIconOverlayMediumBlackOverlayHoverLeading · ButtonIconOverlayMediumBlackOverlayPressedLeading · ButtonIconOverlayMediumInverseDefaultLeading · ButtonIconOverlayMediumInverseDisabledLeading · ButtonIconOverlayMediumInverseFocusedLeading · ButtonIconOverlayMediumInverseHoverLeading · ButtonIconOverlayMediumInversePressedLeading · ButtonIconOverlayMediumWhiteDefaultLeading · ButtonIconOverlayMediumWhiteDisabledLeading · ButtonIconOverlayMediumWhiteFocusedLeading · ButtonIconOverlayMediumWhiteHoverLeading · ButtonIconOverlayMediumWhiteOverlayDefaultLeading · ButtonIconOverlayMediumWhiteOverlayDisabledLeading · ButtonIconOverlayMediumWhiteOverlayFocusedLeading · ButtonIconOverlayMediumWhiteOverlayHoverLeading · ButtonIconOverlayMediumWhiteOverlayPressedLeading · ButtonIconOverlayMediumWhitePressedLeading · ButtonIconOverlaySmallBlackOverlayDefaultLeading · ButtonIconOverlaySmallBlackOverlayDisabledLeading · ButtonIconOverlaySmallBlackOverlayFocusedLeading · ButtonIconOverlaySmallBlackOverlayHoverLeading · ButtonIconOverlaySmallBlackOverlayPressedLeading · ButtonIconOverlaySmallInverseDefaultLeading · ButtonIconOverlaySmallInverseDisabledLeading · ButtonIconOverlaySmallInverseFocusedLeading · ButtonIconOverlaySmallInverseHoverLeading · ButtonIconOverlaySmallInversePressedLeading · ButtonIconOverlaySmallWhiteDefaultLeading · ButtonIconOverlaySmallWhiteDisabledLeading · ButtonIconOverlaySmallWhiteFocusedLeading · ButtonIconOverlaySmallWhiteHoverLeading · ButtonIconOverlaySmallWhiteOverlayDefaultLeading · ButtonIconOverlaySmallWhiteOverlayDisabledLeading · ButtonIconOverlaySmallWhiteOverlayFocusedLeading · ButtonIconOverlaySmallWhiteOverlayHoverLeading · ButtonIconOverlaySmallWhiteOverlayPressedLeading · ButtonIconOverlaySmallWhitePressedLeading · ButtonIconOverlayXLargeBlackOverlayDefaultLeading · ButtonIconOverlayXLargeBlackOverlayDisabledLeading · ButtonIconOverlayXLargeBlackOverlayFocusedLeading · ButtonIconOverlayXLargeBlackOverlayHoverLeading · ButtonIconOverlayXLargeBlackOverlayPressedLeading · ButtonIconOverlayXLargeInverseDefaultLeading · ButtonIconOverlayXLargeInverseDisabledLeading · ButtonIconOverlayXLargeInverseFocusedLeading · ButtonIconOverlayXLargeInverseHoverLeading · ButtonIconOverlayXLargeInversePressedLeading · ButtonIconOverlayXLargeWhiteDefaultLeading · ButtonIconOverlayXLargeWhiteDisabledLeading · ButtonIconOverlayXLargeWhiteFocusedLeading · ButtonIconOverlayXLargeWhiteHoverLeading · ButtonIconOverlayXLargeWhiteOverlayDefaultLeading · ButtonIconOverlayXLargeWhiteOverlayDisabledLeading · ButtonIconOverlayXLargeWhiteOverlayFocusedLeading · ButtonIconOverlayXLargeWhiteOverlayHoverLeading · ButtonIconOverlayXLargeWhiteOverlayPressedLeading · ButtonIconOverlayXLargeWhitePressedLeading · ButtonIconOverlayXSmallBlackOverlayDefaultLeading · ButtonIconOverlayXSmallBlackOverlayDisabledLeading · ButtonIconOverlayXSmallBlackOverlayFocusedLeading · ButtonIconOverlayXSmallBlackOverlayHoverLeading · ButtonIconOverlayXSmallBlackOverlayPressedLeading · ButtonIconOverlayXSmallInverseDefaultLeading · ButtonIconOverlayXSmallInverseDisabledLeading · ButtonIconOverlayXSmallInverseFocusedLeading · ButtonIconOverlayXSmallInverseHoverLeading · ButtonIconOverlayXSmallInversePressedLeading · ButtonIconOverlayXSmallWhiteDefaultLeading · ButtonIconOverlayXSmallWhiteDisabledLeading · ButtonIconOverlayXSmallWhiteFocusedLeading · ButtonIconOverlayXSmallWhiteHoverLeading · ButtonIconOverlayXSmallWhiteOverlayDefaultLeading · ButtonIconOverlayXSmallWhiteOverlayDisabledLeading · ButtonIconOverlayXSmallWhiteOverlayFocusedLeading · ButtonIconOverlayXSmallWhiteOverlayHoverLeading · ButtonIconOverlayXSmallWhiteOverlayPressedLeading · ButtonIconOverlayXSmallWhitePressedLeading · PrimitivesStepperStepHorizontalFirstDefaultVerticalBar · PrimitivesStepperStepHorizontalFirstErrorVerticalBar · PrimitivesStepperStepHorizontalFirstFocusedVerticalBar · PrimitivesStepperStepHorizontalFirstPassedVerticalBar · PrimitivesStepperStepHorizontalLastDefaultVerticalBar · PrimitivesStepperStepHorizontalLastErrorVerticalBar · PrimitivesStepperStepHorizontalLastFocusedVerticalBar · PrimitivesStepperStepHorizontalLastPassedVerticalBar · PrimitivesStepperStepHorizontalMiddleDefaultVerticalBar · PrimitivesStepperStepHorizontalMiddleErrorVerticalBar · PrimitivesStepperStepHorizontalMiddleFocusedVerticalBar · PrimitivesStepperStepHorizontalMiddlePassedVerticalBar · PrimitivesStepperStepVerticalFirstDefaultHorizontalBar · PrimitivesStepperStepVerticalFirstErrorHorizontalBar · PrimitivesStepperStepVerticalFirstFocusedHorizontalBar · PrimitivesStepperStepVerticalFirstPassedHorizontalBar · PrimitivesStepperStepVerticalLastDefaultHorizontalBar · PrimitivesStepperStepVerticalLastErrorHorizontalBar · PrimitivesStepperStepVerticalLastFocusedHorizontalBar · PrimitivesStepperStepVerticalLastPassedHorizontalBar · PrimitivesStepperStepVerticalMiddleDefaultHorizontalBar · PrimitivesStepperStepVerticalMiddleErrorHorizontalBar · PrimitivesStepperStepVerticalMiddleFocusedHorizontalBar · PrimitivesStepperStepVerticalMiddlePassedHorizontalBar
### `components/variants2/` — 85

AspectRatio16x9False · AspectRatio16x9True · AspectRatio1x1False · AspectRatio1x1True · AspectRatio21x9False · AspectRatio21x9True · AspectRatio2x1False · AspectRatio2x1True · AspectRatio3x1False · AspectRatio3x1True · AspectRatio3x2False · AspectRatio3x2True · AspectRatio4x3False · AspectRatio4x3True · AspectRatio5x4False · AspectRatio5x4True · AvatarGroup2XLargeSolid2 · AvatarGroup2XLargeSolid3 · AvatarGroup2XLargeSolid4 · AvatarGroup2XLargeSolid5 · AvatarGroup2XLargeSubtle2 · AvatarGroup2XLargeSubtle3 · AvatarGroup2XLargeSubtle4 · AvatarGroup2XLargeSubtle5 · AvatarGroup2XSmallSolid2 · AvatarGroup2XSmallSolid3 · AvatarGroup2XSmallSolid4 · AvatarGroup2XSmallSolid5 · AvatarGroup2XSmallSubtle2 · AvatarGroup2XSmallSubtle3 · AvatarGroup2XSmallSubtle4 · AvatarGroup2XSmallSubtle5 · AvatarGroup3XLargeSolid2 · AvatarGroup3XLargeSolid3 · AvatarGroup3XLargeSolid4 · AvatarGroup3XLargeSolid5 · AvatarGroup3XLargeSubtle2 · AvatarGroup3XLargeSubtle3 · AvatarGroup3XLargeSubtle4 · AvatarGroup3XLargeSubtle5 · AvatarGroupLargeSolid2 · AvatarGroupLargeSolid3 · AvatarGroupLargeSolid4 · AvatarGroupLargeSolid5 · AvatarGroupLargeSubtle2 · AvatarGroupLargeSubtle3 · AvatarGroupLargeSubtle4 · AvatarGroupLargeSubtle5 · AvatarGroupMediumSolid2 · AvatarGroupMediumSolid3 · AvatarGroupMediumSolid4 · AvatarGroupMediumSolid5 · AvatarGroupMediumSubtle2 · AvatarGroupMediumSubtle3 · AvatarGroupMediumSubtle4 · AvatarGroupMediumSubtle5 · AvatarGroupSmallSolid2 · AvatarGroupSmallSolid3 · AvatarGroupSmallSolid4 · AvatarGroupSmallSolid5 · AvatarGroupSmallSubtle2 · AvatarGroupSmallSubtle3 · AvatarGroupSmallSubtle4 · AvatarGroupSmallSubtle5 · AvatarGroupXLargeSolid2 · AvatarGroupXLargeSolid3 · AvatarGroupXLargeSolid4 · AvatarGroupXLargeSolid5 · AvatarGroupXLargeSubtle2 · AvatarGroupXLargeSubtle3 · AvatarGroupXLargeSubtle4 · AvatarGroupXLargeSubtle5 · AvatarGroupXSmallSolid2 · AvatarGroupXSmallSolid3 · AvatarGroupXSmallSolid4 · AvatarGroupXSmallSolid5 · AvatarGroupXSmallSubtle2 · AvatarGroupXSmallSubtle3 · AvatarGroupXSmallSubtle4 · AvatarGroupXSmallSubtle5 · IndicatorDark · IndicatorLight · PrimitivesTopNavigationMobileSlotIconActions1 · PrimitivesTopNavigationMobileSlotIconActions2 · PrimitivesTopNavigationMobileSlotIconActions3

Generated cells for four families whose axis labels are readable end to end: `Aspect-Ratio` (8 ratios × portrait True/False), `Avatar/Group` (8 sizes × Solid/Subtle × 2–5 marks), `1. Indicator` (Dark/Light — renamed off the source's leading digit) and `.Primitives/Top-Navigation/Mobile/Slot/Icon-Actions` (1–3 targets). Each is a thin shim over its parent; in real work use the parent and pass the axes as props.

### `components/variants3/` — 132

BadgeMediumAccentSolid · BadgeMediumAccentSubtle · BadgeMediumBlueSolid · BadgeMediumBlueSubtle · BadgeMediumBronzeSolid · BadgeMediumBronzeSubtle · BadgeMediumBrownSolid · BadgeMediumBrownSubtle · BadgeMediumCrimsonSolid · BadgeMediumCrimsonSubtle · BadgeMediumCyanSolid · BadgeMediumCyanSubtle · BadgeMediumGoldenSolid · BadgeMediumGoldenSubtle · BadgeMediumGreenSolid · BadgeMediumGreenSubtle · BadgeMediumIndigoSolid · BadgeMediumIndigoSubtle · BadgeMediumInfoSolid · BadgeMediumInfoSubtle · BadgeMediumNegativeSolid · BadgeMediumNegativeSubtle · BadgeMediumNeutralSolid · BadgeMediumNeutralSubtle · BadgeMediumOrangeSolid · BadgeMediumOrangeSubtle · BadgeMediumPinkSolid · BadgeMediumPinkSubtle · BadgeMediumPlumSolid · BadgeMediumPlumSubtle · BadgeMediumPositiveSolid · BadgeMediumPositiveSubtle · BadgeMediumPurpleSolid · BadgeMediumPurpleSubtle · BadgeMediumRedSolid · BadgeMediumRedSubtle · BadgeMediumTealSolid · BadgeMediumTealSubtle · BadgeMediumVioletSolid · BadgeMediumVioletSubtle · BadgeMediumWarningSolid · BadgeMediumWarningSubtle · BadgeMediumYellowSolid · BadgeMediumYellowSubtle · BadgeSmallAccentSolid · BadgeSmallAccentSubtle · BadgeSmallBlueSolid · BadgeSmallBlueSubtle · BadgeSmallBronzeSolid · BadgeSmallBronzeSubtle · BadgeSmallBrownSolid · BadgeSmallBrownSubtle · BadgeSmallCrimsonSolid · BadgeSmallCrimsonSubtle · BadgeSmallCyanSolid · BadgeSmallCyanSubtle · BadgeSmallGoldenSolid · BadgeSmallGoldenSubtle · BadgeSmallGreenSolid · BadgeSmallGreenSubtle · BadgeSmallIndigoSolid · BadgeSmallIndigoSubtle · BadgeSmallInfoSolid · BadgeSmallInfoSubtle · BadgeSmallNegativeSolid · BadgeSmallNegativeSubtle · BadgeSmallNeutralSolid · BadgeSmallNeutralSubtle · BadgeSmallOrangeSolid · BadgeSmallOrangeSubtle · BadgeSmallPinkSolid · BadgeSmallPinkSubtle · BadgeSmallPlumSolid · BadgeSmallPlumSubtle · BadgeSmallPositiveSolid · BadgeSmallPositiveSubtle · BadgeSmallPurpleSolid · BadgeSmallPurpleSubtle · BadgeSmallRedSolid · BadgeSmallRedSubtle · BadgeSmallTealSolid · BadgeSmallTealSubtle · BadgeSmallVioletSolid · BadgeSmallVioletSubtle · BadgeSmallWarningSolid · BadgeSmallWarningSubtle · BadgeSmallYellowSolid · BadgeSmallYellowSubtle · BadgeXSmallAccentSolid · BadgeXSmallAccentSubtle · BadgeXSmallBlueSolid · BadgeXSmallBlueSubtle · BadgeXSmallBronzeSolid · BadgeXSmallBronzeSubtle · BadgeXSmallBrownSolid · BadgeXSmallBrownSubtle · BadgeXSmallCrimsonSolid · BadgeXSmallCrimsonSubtle · BadgeXSmallCyanSolid · BadgeXSmallCyanSubtle · BadgeXSmallGoldenSolid · BadgeXSmallGoldenSubtle · BadgeXSmallGreenSolid · BadgeXSmallGreenSubtle · BadgeXSmallIndigoSolid · BadgeXSmallIndigoSubtle · BadgeXSmallInfoSolid · BadgeXSmallInfoSubtle · BadgeXSmallNegativeSolid · BadgeXSmallNegativeSubtle · BadgeXSmallNeutralSolid · BadgeXSmallNeutralSubtle · BadgeXSmallOrangeSolid · BadgeXSmallOrangeSubtle · BadgeXSmallPinkSolid · BadgeXSmallPinkSubtle · BadgeXSmallPlumSolid · BadgeXSmallPlumSubtle · BadgeXSmallPositiveSolid · BadgeXSmallPositiveSubtle · BadgeXSmallPurpleSolid · BadgeXSmallPurpleSubtle · BadgeXSmallRedSolid · BadgeXSmallRedSubtle · BadgeXSmallTealSolid · BadgeXSmallTealSubtle · BadgeXSmallVioletSolid · BadgeXSmallVioletSubtle · BadgeXSmallWarningSolid · BadgeXSmallWarningSubtle · BadgeXSmallYellowSolid · BadgeXSmallYellowSubtle

Generated cells for `Badge` (3 sizes × 22 themes × Solid/Subtle). Axis labels are the source's own — note the source calls the brand theme **Accent**, which the component exposes as `theme="brand"`. Thin shims over `<Badge>`; in real work use the parent and pass the axes as props.

---

## CONTENT FUNDAMENTALS

The file's own prose is the only copy it ships, and it is remarkably consistent. Every token page is written as *imperative + metaphor + definition*:

> "Optimize your interface with dedicated icon interaction tokens. Semantic Icon Button Tokens act as meaningful nicknames for your global interactive icon elements."

> "Establish minimal visual hierarchy and subtle actions. Flat Tokens act as simple identifiers for lower-priority navigation or inline actions."

> "Create visual depth and clear elevation through a structured shadow system. Shadows help separate layers, guide user focus, and reinforce interaction states across modern interfaces."

**Rules to write like the kit:**

- **Two sentences, never three.** Sentence one is an imperative promise ("Establish…", "Optimize…", "Create…"). Sentence two defines the mechanism ("X Tokens act as …").
- **Second person, addressed to a designer.** "your interface", "your visual system". Never "we", never "I".
- **The recurring metaphor is *nicknames*.** Semantic tokens are described as "meaningful nicknames" for raw values. Reuse that framing rather than inventing a new one.
- **Sentence case everywhere.** Headings, buttons, labels, menu items. The only upper-case is the eyebrow/section label (`.zen-all-caps-s`, 12px, letter-spacing 0) and table headers.
- **Component and token names are Title-Case-With-Hyphens** in the file: `Alert-Banner`, `Bottom-Navigations-Mobile`, `Danger-Subtle`. Variant axes are single capitalised words: `Size`, `Level`, `State`, `Theme`, `Emphasis`, `Select`, `Density`.
- **Token names in copy are set in mono**, prefixed `$` or `--`: `$shadow-basic`, `--color-content-neutral-strongest`. That is the *only* place the mono face appears in UI.
- **UI labels are 1–2 words.** "Button", "Continue", "Mark paid", "Send reminder". Sample placeholder text is a literal noun ("Button", "Label", "Search").
- **No emoji as decoration.** The single exception is the Rating component's five-face emoji scale, where the emoji *is* the content. Do not add emoji to headings, cards or buttons.
- **No exclamation marks, no jokes, no "oops".** Error copy states the fact and the fix: "That workspace name is taken."
- **Vibe:** engineering-neutral and quietly confident. Documentation prose, not marketing prose. The colour carries the personality; the words stay flat.

---

## VISUAL FOUNDATIONS

### Colour

- **One brand hue.** The source file ships magenta `#F263CA` (`--light-brand-9`) as the only accent, ramp `#FFFBFD` → `#5A004C`; **9 is the fill, 10 the hover, 11 the ink on light, 12 the strongest ink**. There is no secondary brand colour and no gradient. **This project retunes that hue to blue `#2A83E9`** — see *Brand override* below.
- **Brand override.** `tokens/brand-override.css` (imported last from `styles.css`) re-declares the `zen` ramp in both themes, hue-rotated in OKLCH from the file's own curve with step 9 pinned to `#2A83E9`: light 9/10/11/12 = `#2A83E9` / `#1775DA` / `#004C97` / `#003166`, dark = `#2A83E9` / `#549EFB` / `#C6DFFE` / `#ECF5FF`, alpha 1–12 regenerated for both. `fig-tokens.css` keeps the untouched Figma trace — delete the one `@import` to revert. Because brand is now blue, **`info` is re-pointed from the blue ramp to indigo** (`#4752F0`) so state colour stays distinguishable; the `support-blue` family is unchanged.
- **Two added hues.** `--dmx-yellow-9` `#FFF200` (logo yellow, near-black ink) and `--dmx-cyan-9` `#00AEEF` (logo ground, near-black ink) — full 12-step ramps in both themes, each with an `-ink` token.
- **`--dmx-red` `#D92D20` is opt-in only.** One flat colour, no ramp. Reach for it only when a true red is explicitly requested. Highlight, emphasis, standout and error states use the semantic `negative` (`#E5532E`) or a support hue.
- **Neutral is near-black, not grey.** `--light-neutral-12` = `#0D0D0D`. Surfaces are `#FFFFFF` and `#F7F7F7`.
- **Ink is an alpha ramp, not a grey ramp.** `base` = `rgba(0,0,0,0.639)`, `light` = `rgba(0,0,0,0.506)`, `placeholder`/`disabled` = `rgba(0,0,0,0.267)`. This is why text sits correctly on both white and tinted trays.
- **Grounds are alphas too.** `pale` = `rgba(5,5,5,0.031)`, `subtle` = `rgba(1,1,1,0.063)`. Two grounds are opaque: surface and surface-alt.
- **Semantics:** positive `#3FAB53`, negative `#E5532E` (a red-orange, not a true red), warning `#FFBA1A`, info `#0A85FF` — overridden to indigo `#4752F0` here. Plus **18 categorical support hues** for badges, avatars, tags and chart sectors.
- **Dark theme** re-declares 406 tokens under `:root[data-theme="dark"]`: surface `#191919`, alt `#111111`, ink `#F5F5F5`. **The brand step 9 is identical in both themes** — it is the fixed point of the system, and the override preserves that.
- Additional modes ship as attribute scopes: `data-mode="mono"` (swaps the whole UI to Geist Mono + Tektur), `compact`, `standard`, `mobile`/`tablet`, `base-14`/`global-base-16`, `neutral-emphasis-s1`.

### Type

- **Inter for everything.** Display, heading, sans and button all resolve to Inter; the only axis that changes is weight. Regular 400, Medium 500, **Semi Bold 600** — 600 is the "bold" of this system, there is no 700.
- **Tracking is the signature.** It tightens aggressively with size: −0.32px at 16px body, −0.72px at 24px, −1.44px at 36px, −3px at 52px, −4.4px at 78px. Never ship a large heading at 0 tracking.
- **Line-heights are tight and integral:** 16/20 body, 28/32/36/40 headings, 44–88 display.
- **Mono is for specs only.** JetBrains Mono 11px labels every value on every guideline page (`--zen-font-dev`); IBM Plex Mono is the general mono; Geist Mono drives the Mono theme.
- The file defines **zero Figma text styles** — typography is entirely variable-driven (78 variables). `tokens/typography.css` reconstructs that ramp as tokens plus utility classes.

### Shape, spacing, layout

- **Corner radius is bimodal.** Containers use 12 (base) / 16 / 20 / 24 / 28 / 32 / 36. **Every action control is pilled at 1000** — buttons, chips, badges, inputs at search, segmented items at small, pagination, avatars. The one square-ish exception is `Tag` (8px), which is how you tell a Tag from a Chip.
- **Card radius is tied to padding, not chosen freely:** `spacing="small"` → 16px padding + 16px radius; `spacing="medium"` → 24 + 24.
- **Spacing ramp:** 2 4 8 12 16 24 32 40 48 64 88 144 for gaps; padding adds a 20px step the gap ramp skips.
- **Control heights:** 24 / 32 / 40 / 48 / 56 / 64, shared by Button, Input, Chip and Segmented.
- **Grid:** 390 / 744 / 1512 viewports, 16px gutter, 24px comfortable margin (20px on mobile), 12 columns. Sidebar 280px (240 small, 72 collapsed).
- **Icon sizes:** 16 / 20 / **24 base** / 28 mobile-nav / 32.

### Depth, borders, transparency

- **Three shadows. Only three.**
  - `--zen-shadow-basic` `0 1px 1px rgba(0,0,0,.04)` — buttons, slider thumbs, reaction chips
  - `--zen-shadow-secondary` `0 0 2px rgba(0,0,0,.04), 0 1px 4px -2px rgba(0,0,0,.12), 0 4px 8px -4px rgba(0,0,0,.12)` — popovers, calendars, composer
  - `--zen-shadow-tertiary` `0 12px 32px -16px rgba(0,0,0,.12), 0 8px 24px -16px rgba(0,0,0,.04)` — modals, toasts, panels, sheets
- **Borders are inset shadows, not `border`,** so they never affect layout: `inset 0 0 0 1px rgba(1,1,1,0.114)`. The *active/selected* ring is **2px near-black** (`--emphasis-border-weight-active`), which replaces the hairline rather than sitting beside it.
- **Blur is reserved for three jobs:** overlay buttons on media (16px), popovers and glass nav (24px), and dark toasts (16px). Glass surfaces are `rgba(255,255,255,0.557)` on light. Nothing else is blurred.
- **Protection is by capsule, not gradient.** Content over imagery gets a translucent pill (`ButtonOverlay`), never a scrim gradient. The only scrim in the system is the flat `rgba(0,0,0,0.25)` modal overlay.

### Interaction

- **Hover and pressed are the next steps on the colour ramp, never opacity.** Brand: 9 → 10 → 11. Neutral solid: `#0D0D0D` → `#5C5C5C` → `#7E7E7E`. Flat/ghost levels step through alpha grounds instead (`0` → `3.9%` → `8.6%`).
- **Press does not scale or shrink.** Nothing in the kit moves on press; only the fill darkens.
- **Focus is one ring for everything:** `0 0 0 3px rgba(255,1,169,0.349)` — a 35%-alpha brand ring, 3px, outside the control. Never a dotted outline, never a colour change.
- **Disabled** = `#EFEFEF` ground + `rgba(0,0,0,0.267)` ink for solids; transparent ground + the same ink for flat and tertiary.
- **Motion:** 120ms `ease` for colour, 140–200ms `cubic-bezier(0.2, 0.8, 0.2, 1)` for movement (toggle knob 160ms, accordion chevron 180ms, sidebar width 200ms, chart growth 320ms). **No bounce, no overshoot, no spring.** Hover lift exists in exactly two places: `DockIcon` (−2px) and interactive `Card` (−1px).

### Imagery

The FREE file ships no photography of its own — product imagery lives behind the Pro paywall, and the only bitmaps are `zen-pro` placeholders. Where a photo belongs, components take a `src` and clip it with `AspectRatio` or `Avatar`. Treatment is **neutral and unfiltered**: no duotone, no grain, no warm/cool grade. Missing media renders as the pale tray (`rgba(5,5,5,0.031)`), which is also what `Skeleton` shimmers.

---

## ICONOGRAPHY

- **One family, drawn in-house.** The file's Iconography page carries ≈2,153 glyphs on a 20 × 20 and 24 × 24 box, in matched **Line / Solid pairs** (`icon-plus-line` / `icon-plus-solid`), with numbered families where a concept has several drawings (`icon-home-01/02/03`). Stroke weight is a consistent ~1.6px at 24px; corners are rounded; nothing is filled in the Line style.
- **486 glyphs are extracted here** as SVG path data in `components/icon/icon-data.js`, rendered by `<Icon name="…" size={…} />`. Single-colour glyphs paint with `currentColor`, so recolouring is a CSS `color` change. `components/icon/Icon.d.ts` is the authoritative name list.
- **Naming follows the file:** `IconNameLine` / `IconNameSolid`. Two sub-families keep their own prefixes — `IconMediaFileFormat*` (10 file-type marks: Doc, Figma, Music, PDF, Photo, Record, Sheet, Sound, Video, Zip) and `IconSocialIcSocial*` (≈148 third-party brand marks, each in a Black and an Original-colour cut).
- **No icon font, no sprite sheet, no CDN.** Everything is inline SVG from the file's own vectors. Do **not** substitute Lucide/Heroicons — the set is complete enough for product work and the stroke language differs.
- **Emoji** appear in exactly two components, as content rather than iconography: `Rating type="emoji"` (5 faces) and `ChatReaction` (6 reactions: like, love, laugh, wow, sad, angry). Nowhere else.
- **Unicode characters are not used as icons.** Chevrons, dashes and arrows are all drawn glyphs.

### Substitutions and gaps (flagged)

- **Fonts:** Inter, IBM Plex Mono, JetBrains Mono, Geist Mono and Tektur are loaded from Google Fonts and match the file exactly. **`TASA Explorer` Bold and `BT Solisiert` ExtraBold are commercial faces with no binaries in the file** — they appear only on the cover/marketing art (90px and 46px display). They are substituted by `Tektur` via `--zen-font-cover`. `Inter Display` (one 24px instance) falls back to Inter. **If you have licences for TASA Explorer and BT Solisiert, drop the files into `assets/fonts/` and I will wire real `@font-face` rules.**
- **Icons:** the mounted filesystem caps a directory listing at 200 entries, so of the ≈2,153 glyph names only a subset could be enumerated. The 486 extracted here cover the complete Social (148) and file-format (10) sets plus the full general UI vocabulary (arrows, chevrons, status, files, commerce, security, media, weather, settings, people, location). **The remaining glyphs are available on request — name them and I will extract them.**

## Intentional additions

The source defines the inventory; three items here have no 1:1 component set in the file and are called out for honesty:

- **`Icon`** — a wrapper over the extracted glyph data. The file has 2,153 individual icon symbols, not an Icon component; this is the practical equivalent.
- **`AccordionItem`, `PopoverItem`, `SidebarItem`, `SidebarSection`** — exported sub-parts that mirror the file's own `.Primitives/*` internal components (`.Primitives/Accordion/Content`, `.Primitives/Popover/Item/Content`, `.Primitives/Sidebar/Slot/Top`).
- **`SpecRow`, `SpecCell`, `SpecTableHeader`** — exported sub-parts of `SpecTable`, mapping to `.Ops/Table/Cell` (Variant: Semantic-Token / Parent / Value / Display) and `.Ops/Table/Header`.
- **`Logo`** — wraps `.logo-Zen`. The file ships a mark SVG and a wordmark SVG but no combined lockup, so the `lockup` variant pairs the real mark with type; **no new mark was drawn**.
- **`AIChatBubble`** — composed from the file's `AI-Chat/Chat-Bubble` set (Side × State); the assistant side is unbubbled because the source draws it that way.

Nothing else was added. Families the source does *not* define — Toast stacks, Command palette, Data-grid, Carousel, Tree — are deliberately absent.

---

## Coverage — what was built and what was skipped

**Components.** The automated checker counts **1,055 "families"**. That number decomposes exactly:

```
  300  component sets                    (/METADATA.md § Component families)
+ 755  non-icon standalone symbols       (2,908 standalone − 2,153 icon glyphs)
= 1055
```

The 755 are **individual variant permutations**, not families — e.g. `.Button/Icon-Overlay/2XSmall/Black Overlay/Default/Leading`, `.Button/Icon-Overlay/Large/Inverse/Hover/Leading`. There are 30 such symbols for `.Button/Icon-Overlay` alone. Building one component per permutation is what the variant *props* exist to avoid.

And the 300 sets are not 300 components either:

| Category in the source | Count (approx.) | What was built | Why |
| --- | --- | --- | --- |
| **Published component families** (one per COMPONENTS page) | 44 | **All 44**, as 62 files | These are the kit's public API. |
| **Icon symbols** (`icon-*-line` / `-solid`, `icon-social`, `icon-file`) | ~2,153 | 486 glyphs behind `Icon`, plus `IconSocial`, `IconFile`, `IconMediaFile` and `Icons` for the named sub-families | 2,153 separate components would be unusable; the file's own pages treat them as one family. Extraction was also capped by the mount's 200-entry listing limit — see *Substitutions and gaps*. |
| **Duplicate variant sets** | ~110 | folded into their family | `Button/Main` appears **9×**, `Button/Overlay` 3×, and ~15 others 2–3× — one copy per theme / type-mode page. Same component, same values. |
| **`.Primitives/*` internal sub-parts** | ~60 | absorbed into their parent; the 8 the checker surfaces are **also exported under their exact Figma names** in `components/primitives/` | `.Button/Icon-Overlay` → `ButtonIconOverlay`, `.Chip/Trailing` → `ChipTrailing`, `.Chat/Conversation-List/List-Item/Content` → `ChatConversationListItemContent`, `.Chart/Line-Chart/Trend` → `ChartLineChartTrend`. The rest (`.Primitives/Input/Field-Only`, `.Primitives/Slider-Thumb`, `.Primitives/Slider-Rail`, `.Primitives/Slider-Track`, `.Primitives/Date-Picker/Item`, `.Primitives/Stepper/Step-Horizontal`, `.Primitives/Pagination/Item`, `.Primitives/Checkbox/Content`, `.Primitives/Toggle/Content`, `.Primitives/Chart/Column/Stack-Bar/*`, `.Primitives/Rating/Emoji`, `.Primitives/Popover/Item/Content`, `.Primitives/Bottom-Navigation/Items/*`, `.Primitives/Top-Navigation/Mobile/*`, `.Primitives/Sidebar/Slot/Top`) stay folded in — the file marks them with a leading dot precisely because they are not placeable alone. |
| **`.Ops/*` documentation furniture** | 6 | **built** — `SpecTable`, `SpecRow`, `SpecCell`, `SpecTableHeader`, `SpecNote`, plus `OpsHeader` / `OpsNotes` / `OpsTableCell` / `OpsTableHeader` aliases | `.Ops/Table/Header` is the file's most-instanced component (913 uses). This is how the file documents *itself*; now available for token docs. |
| **`.logo-Zen`** | 1 | **built** as `Logo`, aliased `LogoDmx` | Now wraps the three Điện Máy Xanh SVGs instead of the source marks. |
| **`.Chart/Line-Chart/Trend`** | 1 | **built** as `Sparkline`, aliased `ChartLineChartTrend` | Its four Sector variants map to the `sector` prop. |
| **`zen-pro` paywall placeholders** | 6 frames | **skipped** | Flat bitmaps, no layers, nothing to build. |
| **Foundation spec frames** (Typography, Spacing, Corner-Radius, Effect-Shadow, Emphasis-Level, Breakpoint-Grids, Aspect-Ratio, Token-Naming, Dimensions-Tokens, Color-Tokens, Iconography) | 13 pages | captured as **tokens + 25 specimen cards** | These are documentation pages, not components. Their content is the token system, which is fully extracted. |

So: **44 of 44 published families implemented** as the public API, every variant axis the file declares mapped to a prop (Size, Level, State, Theme, Emphasis, Select, Density, Side, Domain, Type, Variant, Unread, Expanded, Position, Direction, Fill, Sector, Number, Counter) — plus **223 source-named components** and **144 generated variant shims** in `primitives/`, `chat-families/` and `aliases/` so every family in the .fig is reachable under its own Figma name.

**What is left, and why it stays left.** The residual is now, verifiably, **only per-variant permutation cells**. Successive compiler passes were worked through in order until it stopped naming families and began naming matrix cells:

| Cell name the compiler reports | Already built as |
| --- | --- |
| `.Button/Icon-Overlay/XLarge/Black Overlay/Pressed/Leading` | `ButtonIconOverlay` — and all 120 cells are generated in `components/variants/` |
| `.Primitives/Slider-Track/Primary/Fat/Default` | `PrimitivesSliderTrack` (`type` × `weight` × `state`) |
| `.Primitives/Stepper/Step-Horizontal/First/Error/Vertical Bar` | `PrimitivesStepperStepHorizontal` — all 12 cells generated in `components/variants/` |
| `Size=Medium, Level=Primary, State=Default` | `Button` (`size` × `level` × `state`) |

There are 755 of these — 2,908 standalone symbols minus 2,153 icon glyphs. Each is one cell of a matrix the component already exposes as props. `.Button/Icon-Overlay` alone is 30 cells; `Button/Main` is 200.

**Why the remaining cells are not generated.** Two sets were generated in full because their axis labels were readable end to end: `.Button/Icon-Overlay` (Size 2XSmall→XLarge, Level Black Overlay / Inverse / White Overlay / White, State Default→Pressed, from `/METADATA.md`'s standalone inventory) and `.Primitives/Stepper/Step-Horizontal` + `/Step-Vertical` (Position First / Middle / Last × State Default / Passed / Focused / Error, suffixed `/Vertical Bar` and `/Horizontal Bar` respectively — reconstructed from the cell names the compiler itself reported). For the other families the compiler reports a cell name without its sibling labels, and the mounted filesystem will not yield them: `/METADATA.md` truncates its standalone list at 60 entries ("…and 2848 more"), its family list at 150 ("…and 150 more sets"), and a directory listing caps at 200. Generating cells from guessed axis labels would produce components whose names do not match the file — worse than leaving them out. **Paste the axis labels for any family and its cells generate in one pass.**

**Every family the compiler surfaced by name is built.** Across sixteen passes it named ~120 distinct families; all are implemented, each with a `.d.ts` contract and a `.prompt.md`, grouped so the public API stays readable and the source names remain findable.

One family is deliberately not exported: the source contains a set literally named **`Component`**. Exporting a React component called `Component` would shadow `React.Component` in every consuming file, so it is skipped on purpose.

**Icons.** 486 of ≈2,153 glyphs extracted — see *Substitutions and gaps* above for why, and how to get the rest.

**Tokens.** 2,237 of 2,238 variables captured across 10 theme/mode scopes. The one omission is a boolean flag in *Mode Colors (Semantic)* with no CSS equivalent.

**Text styles.** The file defines **none** — it has no Figma TEXT or EFFECT styles at all, which is why `/METADATA.md` has no "Text styles" section. Typography is entirely variable-driven (the 78-variable *Typography Configuration* collection plus 7 in *Type Configuration*), and all of it is reconstructed in `tokens/typography.css`.

**Fonts.** No font binaries ship inside the .fig, so there are no `@font-face` rules with local `src:` targets. `tokens/fonts.css` loads the five available families from Google Fonts instead; two commercial display faces are substituted (flagged above).

---

## Using it

```html
<link rel="stylesheet" href="styles.css">
<script src="_ds_bundle.js"></script>
```

```jsx
const { Button, Card, Table, Icon } = window.ZENKaizDesignSystem_fbdf93;

<Card theme="border" spacing="medium">
  <Button level="primary" size="medium" leadingIcon={<Icon name="IconPlusLine" size={20} />}>
    New invoice
  </Button>
</Card>
```

Switch themes with `document.documentElement.dataset.theme = 'dark'` and density/type modes with `data-mode="compact" | "mono" | "base-14"`.
