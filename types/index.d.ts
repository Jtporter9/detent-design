import type * as React from 'react';

type Tone = 'neutral' | 'success' | 'destructive';

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** secondary is the default neutral key; primary once per view. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
  /** 32, 40 or 48px tall. A press scales the face to 0.97. */
  size?: 'sm' | 'md' | 'lg';
  block?: boolean;
  /** Async work to run on press. The button shows loading, then done, by itself. */
  action?: (event: React.MouseEvent) => unknown | Promise<unknown>;
  /** Drive the state yourself instead of passing action. */
  state?: 'idle' | 'loading' | 'done';
  loadingLabel?: React.ReactNode;
  doneLabel?: React.ReactNode;
  /** How long the done label stays, in ms. Default 1800. */
  doneFor?: number;
  /** Renders a link with the same look and press. */
  href?: string;
  type?: 'button' | 'submit' | 'reset';
}
export declare function Button(props: ButtonProps): React.ReactElement;

export interface TabsItem { value: string; label: React.ReactNode; content?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean }
export interface TabsProps {
  items: TabsItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Accessible name of the tab list. */
  label?: string;
  className?: string;
}
export declare function Tabs(props: TabsProps): React.ReactElement;

export interface SwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: React.ReactNode;
  hint?: React.ReactNode;
}
export declare function Switch(props: SwitchProps): React.ReactElement;

export interface CheckboxProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean | 'mixed';
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: React.ReactNode;
  hint?: React.ReactNode;
}
export declare function Checkbox(props: CheckboxProps): React.ReactElement;

export interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  /** Replaces the hint and marks the control invalid. Say how to fix it. */
  error?: React.ReactNode;
  /** Renders a textarea. */
  multiline?: boolean;
}
export declare function Field(props: FieldProps): React.ReactElement;

export interface CardProps {
  title?: React.ReactNode;
  text?: React.ReactNode;
  meta?: React.ReactNode;
  /** Makes the card a link, and interactive. */
  href?: string;
  /** Makes the card a button, and interactive. */
  onClick?: (event: React.MouseEvent) => void;
  className?: string;
  children?: React.ReactNode;
}
export declare function Card(props: CardProps): React.ReactElement;

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** An accent hue, as a tint. For categories; replaces tone. */
  hue?: AccentName;
  tone?: 'neutral' | 'outline' | 'primary' | 'success' | 'warning' | 'destructive';
  /** A pinging dot. Only for something happening right now. */
  live?: boolean;
}
export declare function Badge(props: BadgeProps): React.ReactElement;

export interface SlidingNumberProps extends React.HTMLAttributes<HTMLSpanElement> {
  value: number;
  format?: Intl.NumberFormatOptions;
  locale?: string;
  prefix?: string;
  suffix?: string;
}
export declare function SlidingNumber(props: SlidingNumberProps): React.ReactElement;

export interface ToastData { id?: string; tone?: Tone; title: React.ReactNode; text?: React.ReactNode; /** ms; 0 keeps it until dismissed. Default 5000, or 0 for destructive. */ duration?: number }
export interface ToastProps extends ToastData { onDismiss?: (id: string) => void; dismissLabel?: string }
/** One toast. Normally rendered for you by Toaster. */
export declare function Toast(props: ToastProps): React.ReactElement;
export interface ToasterProps { toasts: ToastData[]; onDismiss?: (id: string) => void; /** In the flow instead of fixed to the bottom right. */ inline?: boolean; label?: string; className?: string }
export declare function Toaster(props: ToasterProps): React.ReactElement;
export declare function useToasts(initial?: ToastData[]): { toasts: ToastData[]; push: (toast: ToastData) => string; dismiss: (id: string) => void };

export interface ProgressProps { /** 0 to 100. */ value?: number; label?: React.ReactNode; showValue?: boolean; className?: string }
export declare function Progress(props: ProgressProps): React.ReactElement;
export interface StepperProps {
  steps: { label: React.ReactNode; hint?: React.ReactNode }[];
  /** Index of the step in progress; steps.length means all done. */
  current?: number;
  /** Makes finished steps pressable. */
  onStepChange?: (index: number) => void;
  label?: string;
  className?: string;
}
export declare function Stepper(props: StepperProps): React.ReactElement;

export interface LoaderProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'matrix' | 'keys';
  size?: 'md' | 'lg';
  /** What is loading. Read by screen readers. */
  label?: string;
  showLabel?: boolean;
}
export declare function Loader(props: LoaderProps): React.ReactElement;

export interface DockItem { id: string; label: React.ReactNode; icon?: React.ReactNode; href?: string; onSelect?: (event: React.MouseEvent) => void }
export interface DockProps {
  items: DockItem[];
  /** id of the current page: the filled key. */
  current?: string;
  onSelect?: (id: string, event: React.MouseEvent) => void;
  label?: string;
  /** How far the pointer's pull reaches, px. Default 140. */
  reach?: number;
  /** How far the nearest key rises, px. Default 6. */
  rise?: number;
  className?: string;
}
export declare function Dock(props: DockProps): React.ReactElement;

export interface KineticTextProps extends React.HTMLAttributes<HTMLElement> {
  text: string;
  as?: keyof JSX.IntrinsicElements;
  play?: boolean;
  /** Change it to play again. */
  replay?: number;
}
export declare function KineticText(props: KineticTextProps): React.ReactElement;
export interface KineticSwapProps extends React.HTMLAttributes<HTMLSpanElement> {
  words: string[];
  /** ms between words. Default 2200. */
  interval?: number;
  /** Keep cycling. Off by default: it stops on the last word. */
  loop?: boolean;
  paused?: boolean;
  replay?: number;
}
export declare function KineticSwap(props: KineticSwapProps): React.ReactElement;

export interface FlowProps extends React.SVGAttributes<SVGSVGElement> {
  /** Up to five source names. */
  sources: string[];
  node?: string;
  output?: string;
  /** 0 to 1. */
  progress?: number;
  /** Whether the job is running now. */
  active?: boolean;
  /** Below this width it renders a Progress bar instead. Default 520. */
  minWidth?: number;
}
export declare function Flow(props: FlowProps): React.ReactElement;

export type IconName = 'check' | 'minus' | 'x' | 'plus' | 'alert' | 'info' | 'home' | 'inbox' | 'chart' | 'sliders' | 'search' | 'arrow' | 'file' | 'users' | 'chevron' | 'dots' | 'menu' | 'upload' | 'trash' | 'copy' | 'pencil' | 'calendar' | 'table' | 'grip' | 'send' | 'back' | 'next' | 'play' | 'pause' | 'mic' | 'micoff' | 'phone' | 'sun' | 'moon';
export interface IconProps extends React.SVGAttributes<SVGSVGElement> { name: IconName; size?: 'sm' }
export declare function Icon(props: IconProps): React.ReactElement;

export interface Spring { type: 'spring'; stiffness: number; damping: number; mass: number }
/** The motion numbers, ready for Motion's transition prop and Reanimated's withSpring. */
export declare const motion: {
  duration: { press: 90; pop: 150; move: 180; shift: 320; hero: 640 };
  stagger: 36;
  ease: { out: [number, number, number, number]; in: [number, number, number, number]; standard: [number, number, number, number] };
  spring: { snap: Spring; glide: Spring; pop: Spring };
  /** Scale while held: buttons and cards, then small controls. */
  press: { scale: 0.97; scaleSmall: 0.92 };
};
export declare function useReducedMotion(): boolean;

export type AccentName = 'navy' | 'cobalt' | 'slate' | 'teal' | 'pine' | 'olive' | 'ochre' | 'clay' | 'mulberry' | 'crimson' | 'graphite';
/** Every accent name, in picker order. Each is a valid data-accent value. */
export declare const accents: AccentName[];

export interface SelectOption { value: string; /** Plain text: typing jumps to it. */ label: string; hint?: React.ReactNode; disabled?: boolean }
export interface SelectProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'value' | 'defaultValue' | 'type'> {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  label?: React.ReactNode;
  hint?: React.ReactNode;
  /** Replaces the hint and marks the control invalid. Say how to fix it. */
  error?: React.ReactNode;
  /** Shown until something is picked. Default "Choose one". */
  placeholder?: string;
  /** Adds a hidden input so the value goes with a form. */
  name?: string;
  /** Starts open, without taking the focus. */
  defaultOpen?: boolean;
}
export declare function Select(props: SelectProps): React.ReactElement;

export interface RadioOption { value: string; label: React.ReactNode; hint?: React.ReactNode; /** At the far end of the row: a price or a count. */ meta?: React.ReactNode; disabled?: boolean }
export interface RadioGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue'> {
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Names the group. Without it, pass an aria-label. */
  label?: React.ReactNode;
  variant?: 'list' | 'cards';
  /** Cards per row. They stack under 560px. */
  columns?: number;
}
export declare function RadioGroup(props: RadioGroupProps): React.ReactElement;

export interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'min' | 'max' | 'step' | 'type' | 'onChange'> {
  value?: number;
  /** Default: the middle of the range. */
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: React.ReactNode;
  hint?: React.ReactNode;
  /** How the figure is written, on screen and for screen readers. */
  format?: Intl.NumberFormatOptions;
  /** A unit after the figure, such as "%". */
  suffix?: string;
  showValue?: boolean;
}
export declare function Slider(props: SliderProps): React.ReactElement;

export interface NumberFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'min' | 'max' | 'step' | 'type' | 'role' | 'inputMode' | 'autoComplete' | 'onChange' | 'onBlur' | 'onKeyDown'> {
  value?: number;
  defaultValue?: number;
  /** Called on a press, an arrow key, Enter or blur; not on every keystroke. */
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  /** Its decimals set how many the value keeps. */
  step?: number;
  label?: React.ReactNode;
  hint?: React.ReactNode;
}
export declare function NumberField(props: NumberFieldProps): React.ReactElement;

/** What the list needs. Files the person picks are real File objects. */
export interface FileDropItem { name: string; size: number }
export interface FileDropProps {
  label?: React.ReactNode;
  browseLabel?: React.ReactNode;
  /** Say the accepted types and size limit here. */
  hint?: React.ReactNode;
  /** As on a file input: ".pdf,.png" or "image/*". Checked on drop too. */
  accept?: string;
  /** Default true. When false, a new file replaces the old one. */
  multiple?: boolean;
  disabled?: boolean;
  defaultFiles?: (File | FileDropItem)[];
  /** The whole list, after every change. Nothing is uploaded for you. */
  onFilesChange?: (files: (File | FileDropItem)[]) => void;
  className?: string;
}
export declare function FileDrop(props: FileDropProps): React.ReactElement;

export interface AccentPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue'> {
  value?: AccentName;
  /** Default "navy". */
  defaultValue?: AccentName;
  /** Put the name in data-accent on the element to re-hue. */
  onValueChange?: (accent: AccentName) => void;
  /** Which hues to offer. Default: all eleven. */
  options?: AccentName[];
  label?: React.ReactNode;
  /** Show the picked hue's name. Default true. */
  showName?: boolean;
}
export declare function AccentPicker(props: AccentPickerProps): React.ReactElement;

export interface DialogProps extends Omit<React.DialogHTMLAttributes<HTMLDialogElement>, 'title' | 'open'> {
  open?: boolean;
  /** Called with false on Escape, a backdrop press or the close key. Set open yourself. */
  onOpenChange?: (open: boolean) => void;
  /** Names the dialog. Always give one. */
  title: React.ReactNode;
  text?: React.ReactNode;
  /** The keys, the way out first. */
  footer?: React.ReactNode;
  side?: 'center' | 'right' | 'left' | 'bottom';
  /** 400, 480 or 680px wide. Centred dialogs only. */
  size?: 'sm' | 'md' | 'lg';
  /** false removes the close key and ignores Escape and the backdrop. */
  dismissible?: boolean;
  /** Draws the panel in the page, with no backdrop. For documentation and mocks. */
  inline?: boolean;
  closeLabel?: string;
}
/** Put data-autofocus on the element that should receive focus on opening. */
export declare function Dialog(props: DialogProps): React.ReactElement | null;

export interface SheetProps extends Omit<DialogProps, 'side'> {
  /** Default right. */
  side?: 'right' | 'left' | 'bottom';
}
export declare function Sheet(props: SheetProps): React.ReactElement;

export interface PopoverProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** One element that takes onClick and ARIA attributes, normally a Button. */
  trigger: React.ReactElement;
  /** Accessible name of the panel. */
  label?: string;
  /** Flips when there is no room. */
  side?: 'bottom' | 'top';
  align?: 'start' | 'center' | 'end';
  open?: boolean;
  /** Does not take focus on load. */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Content, or a function that receives close. */
  children?: React.ReactNode | ((close: () => void) => React.ReactNode);
}
export declare function Popover(props: PopoverProps): React.ReactElement;

export interface MenuAction {
  id: string;
  label: React.ReactNode;
  icon?: IconName;
  /** Shown only. Wire the key up yourself. */
  shortcut?: string;
  tone?: 'destructive';
  disabled?: boolean;
  /** Makes the row an on or off choice. */
  checked?: boolean;
  /** How an on or off row shows its state. 'check' (default) closes the menu when picked; 'switch' draws a switch at the end and stays open. */
  control?: 'check' | 'switch';
  onSelect?: () => void;
}
export type MenuItem = MenuAction | { separator: true } | { heading: React.ReactNode };
export interface MenuProps {
  /** One element that takes onClick and ARIA attributes, normally a Button. */
  trigger: React.ReactElement;
  items: MenuItem[];
  /** Accessible name of the list. */
  label?: string;
  side?: 'bottom' | 'top';
  align?: 'start' | 'center' | 'end';
  defaultOpen?: boolean;
  onSelect?: (id: string) => void;
  className?: string;
}
export declare function Menu(props: MenuProps): React.ReactElement;

export interface TooltipProps {
  label: React.ReactNode;
  side?: 'top' | 'bottom';
  /** ms before a hover shows it. Default 300. Keyboard focus shows it at once. */
  delay?: number;
  defaultOpen?: boolean;
  /** A key to show beside the label. */
  shortcut?: string;
  /** One element that takes ARIA attributes. An icon-only key still needs its own aria-label. */
  children: React.ReactElement;
}
export declare function Tooltip(props: TooltipProps): React.ReactElement;

export interface CommandItem {
  id: string;
  label: string;
  group?: string;
  icon?: IconName;
  shortcut?: string;
  /** Other words people might type, separated by spaces. */
  keywords?: string;
  onSelect?: () => void;
}
export interface CommandProps {
  items: CommandItem[];
  onSelect?: (id: string) => void;
  label?: string;
  placeholder?: string;
  emptyText?: React.ReactNode;
  /** Only for a palette the person has just opened. */
  autoFocus?: boolean;
  className?: string;
}
export declare function Command(props: CommandProps): React.ReactElement;


/** What onSelect receives: a click on the control, or a small stand-in when the item was picked from a menu. */
export interface NavSelectEvent { defaultPrevented: boolean; preventDefault(): void }

export interface SpotlightNavItem { id: string; label: React.ReactNode; href?: string; onSelect?: (event: NavSelectEvent) => void }
export interface SpotlightNavProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  items: SpotlightNavItem[];
  /** id of the current page. */
  current?: string;
  /** preventDefault() stops the page load of an item with href. */
  onSelect?: (id: string, event: NavSelectEvent) => void;
  brand?: React.ReactNode;
  /** One control on the right. */
  action?: React.ReactNode;
  /** Accessible name of the nav. Default "Main". */
  label?: string;
  /** Width of the bar in px under which the links fold into a menu. Default 620. */
  minWidth?: number;
}
export declare function SpotlightNav(props: SpotlightNavProps): React.ReactElement;

export interface BreadcrumbsItem { id: string; label: React.ReactNode; href?: string }
export interface BreadcrumbsProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onSelect'> {
  /** Top level first, this page last. */
  items: BreadcrumbsItem[];
  /** Cells shown before the middle folds. Default 4, never fewer than 3. */
  max?: number;
  /** preventDefault() stops the page load of an item with href. */
  onSelect?: (id: string, event: NavSelectEvent) => void;
  /** Accessible name. Default "Breadcrumb". */
  label?: string;
}
export declare function Breadcrumbs(props: BreadcrumbsProps): React.ReactElement;

export interface PaginationProps extends React.HTMLAttributes<HTMLElement> {
  /** The current page, from 1. */
  page: number;
  /** How many pages there are. */
  count: number;
  onPageChange?: (page: number) => void;
  /** Accessible name. Default "Pages". */
  label?: string;
}
export declare function Pagination(props: PaginationProps): React.ReactElement;

export interface AccordionItem { id: string; title: React.ReactNode; content: React.ReactNode }
export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  items: AccordionItem[];
  defaultOpen?: string | string[];
  /** Lets several panels stay open. */
  multiple?: boolean;
  /** Heading tag around each title. Default h3. */
  as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}
export declare function Accordion(props: AccordionProps): React.ReactElement;

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Gives the initials, the accessible name and the default tint. */
  name: string;
  /** Falls back to the initials if it does not load. */
  src?: string;
  hue?: AccentName;
  /** 28, 40 or 56px. */
  size?: 'sm' | 'md' | 'lg';
}
export declare function Avatar(props: AvatarProps): React.ReactElement;
export interface AvatarGroupProps extends React.HTMLAttributes<HTMLUListElement> {
  people: AvatarProps[];
  /** How many to show before "+3". Default 4. */
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  /** Accessible name of the list. */
  label?: string;
}
export declare function AvatarGroup(props: AvatarGroupProps): React.ReactElement;

export interface TableColumn<Row = any> {
  key: string;
  label: React.ReactNode;
  render?: (row: Row) => React.ReactNode;
  /** "end" for figures. */
  align?: 'start' | 'end';
  sortable?: boolean;
  /** What to sort by when row[key] does not sort well. Numbers sort as numbers. */
  sortValue?: (row: Row) => string | number | null | undefined;
}
export interface TableProps<Row = any> extends React.HTMLAttributes<HTMLDivElement> {
  /** The first column names the row; make its raw value text. */
  columns: TableColumn<Row>[];
  rows: Row[];
  /** The field that identifies a row. Default "id". */
  rowKey?: string;
  /** What the table holds. Read by screen readers, not shown. */
  caption?: React.ReactNode;
  defaultSort?: { key: string; dir: 'asc' | 'desc' };
  selectable?: boolean;
  /** Keys of the picked rows. */
  selected?: (string | number)[];
  defaultSelected?: (string | number)[];
  onSelectedChange?: (keys: (string | number)[]) => void;
  emptyText?: React.ReactNode;
}
export declare function Table<Row = any>(props: TableProps<Row>): React.ReactElement;

export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  label: React.ReactNode;
  value: number;
  format?: Intl.NumberFormatOptions;
  prefix?: string;
  suffix?: string;
  /** A percentage: 12 or -18. */
  change?: number;
  /** What the change is against: "vs last month". */
  compare?: React.ReactNode;
  /** Which direction is good news. Colours the change. */
  good?: 'up' | 'down';
}
export declare function Stat(props: StatProps): React.ReactElement;

export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: 'info' | 'success' | 'warning' | 'destructive';
  title: React.ReactNode;
  /** One small Button. */
  action?: React.ReactNode;
  /** Adds a close button. Removing the alert is up to you. */
  onDismiss?: (event: React.MouseEvent) => void;
  dismissLabel?: string;
}
export declare function Alert(props: AlertProps): React.ReactElement;

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title: React.ReactNode;
  text?: React.ReactNode;
  action?: React.ReactNode;
  /** Icon in the empty slot. Default "inbox". */
  icon?: IconName;
}
export declare function EmptyState(props: EmptyStateProps): React.ReactElement;

export interface SkeletonProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'text' | 'row' | 'card';
  /** For text and card. Default 3. */
  lines?: number;
  /** For row. Default 3. */
  rows?: number;
  /** What is loading. Read by screen readers. */
  label?: string;
}
export declare function Skeleton(props: SkeletonProps): React.ReactElement;

export interface LabelRow { id?: string | number; label?: React.ReactNode; text: React.ReactNode }
export interface LabelRowsProps extends Omit<React.HTMLAttributes<HTMLUListElement>, 'label'> {
  /** A row without a label takes the whole width. */
  items: LabelRow[];
  /** What the list is. Read by screen readers. */
  label?: string;
}
export declare function LabelRows(props: LabelRowsProps): React.ReactElement;

/** A function, or Intl.NumberFormat options. */
export type NumberFormatProp = ((value: number) => string) | Intl.NumberFormatOptions;
export interface ChartSeries { key: string; label: string; color?: string }
export interface ChartReference { value: number; label: string }
interface ChartBase { title?: React.ReactNode; text?: React.ReactNode; /** One control in the corner. */ action?: React.ReactNode; className?: string }
interface PlotProps extends ChartBase {
  data: Record<string, any>[];
  /** Key of each point's label. Default "label". */
  x?: string;
  series: ChartSeries[];
  format?: NumberFormatProp;
  /** Default 240. */
  height?: number;
  reference?: ChartReference;
}
export interface LineChartProps extends PlotProps { area?: boolean; /** Where the axis starts. Default 0. */ min?: number | 'auto' }
export declare function LineChart(props: LineChartProps): React.ReactElement;
export interface BarChartProps extends PlotProps { stacked?: boolean; /** Label of the bar the chart is about. One series only. */ highlight?: string | number }
export declare function BarChart(props: BarChartProps): React.ReactElement;
export interface BarListItem { id?: string; label: string; value: number; href?: string }
export interface BarListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title' | 'onSelect'> { title?: React.ReactNode; text?: React.ReactNode; items: BarListItem[]; format?: NumberFormatProp; max?: number; sorted?: boolean; onSelect?: (id: string) => void }
export declare function BarList(props: BarListProps): React.ReactElement;
export interface DonutChartProps extends ChartBase { parts: { label: string; value: number; color?: string }[]; format?: NumberFormatProp; total?: React.ReactNode; totalLabel?: string; size?: number }
export declare function DonutChart(props: DonutChartProps): React.ReactElement;
export interface ProgressRingProps extends React.HTMLAttributes<HTMLDivElement> { value: number; max?: number; label: string; size?: number; suffix?: string; format?: Intl.NumberFormatOptions }
export declare function ProgressRing(props: ProgressRingProps): React.ReactElement;
export interface SparklineProps extends Omit<React.SVGProps<SVGSVGElement>, 'values' | 'ref'> { values: number[]; label: string; width?: number; height?: number; area?: boolean; color?: string }
export declare function Sparkline(props: SparklineProps): React.ReactElement;
export interface HeatmapProps extends ChartBase { rows: string[]; columns: string[]; values: (number | null)[][]; format?: NumberFormatProp; /** Added after each value, with its space. */ unit?: string }
export declare function Heatmap(props: HeatmapProps): React.ReactElement;

export interface RevealProps extends React.HTMLAttributes<HTMLElement> { as?: string; effect?: 'rise' | 'fade' | 'slide' | 'scale'; /** Children arrive one after another. */ stagger?: boolean; /** ms */ delay?: number; /** Share that must be in view, 0 to 1. Default 0.2. */ amount?: number; once?: boolean }
export declare function Reveal(props: RevealProps): React.ReactElement;
export interface CountUpProps extends React.HTMLAttributes<HTMLSpanElement> { value: number; format?: Intl.NumberFormatOptions; locale?: string; prefix?: string; suffix?: string }
export declare function CountUp(props: CountUpProps): React.ReactElement;
export interface ScrollProgressProps extends React.HTMLAttributes<HTMLDivElement> { /** Follow the scrolling box it sits in instead of the page. */ contained?: boolean }
export declare function ScrollProgress(props: ScrollProgressProps): React.ReactElement;
export interface ScrollStoryStep { id?: string; title: React.ReactNode; text: React.ReactNode; media: React.ReactNode; action?: React.ReactNode }
export interface ScrollStoryProps extends React.HTMLAttributes<HTMLDivElement> { steps: ScrollStoryStep[]; side?: 'start' | 'end' }
export declare function ScrollStory(props: ScrollStoryProps): React.ReactElement;
export interface ImageRevealProps extends React.HTMLAttributes<HTMLElement> { src?: string; alt?: string; /** CSS aspect-ratio. Default "3 / 2". */ ratio?: string; from?: 'bottom' | 'top' | 'left' | 'right'; caption?: React.ReactNode }
export declare function ImageReveal(props: ImageRevealProps): React.ReactElement;

interface CalendarDates { /** "2026-03-14". */ value?: string; defaultValue?: string; onValueChange?: (date: string) => void; min?: string; max?: string; isDisabled?: (date: string) => boolean; /** Overrides the clock, for tests and previews. */ today?: string; /** 0 is Sunday. */ weekStart?: number; locale?: string }
export interface CalendarProps extends CalendarDates, Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue'> { label?: string }
export declare function Calendar(props: CalendarProps): React.ReactElement;
export interface DatePickerProps extends CalendarDates { label?: React.ReactNode; hint?: React.ReactNode; error?: React.ReactNode; placeholder?: string; format?: Intl.DateTimeFormatOptions; name?: string; disabled?: boolean; defaultOpen?: boolean; id?: string; className?: string }
export declare function DatePicker(props: DatePickerProps): React.ReactElement;
export interface TimeSlotsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue'> { label?: React.ReactNode; slots: (string | { value: string; label?: React.ReactNode; disabled?: boolean })[]; value?: string; defaultValue?: string; onValueChange?: (slot: string) => void; emptyText?: React.ReactNode; name?: string }
export declare function TimeSlots(props: TimeSlotsProps): React.ReactElement;
export interface ComboboxOption { value: string; label: string; hint?: string; keywords?: string; disabled?: boolean }
interface ComboboxBase { label?: React.ReactNode; hint?: React.ReactNode; error?: React.ReactNode; options: ComboboxOption[]; placeholder?: string; emptyText?: React.ReactNode; /** false when a server does the filtering. */ filter?: boolean; loading?: boolean; onQueryChange?: (text: string) => void; name?: string; disabled?: boolean; id?: string; className?: string }
export type ComboboxProps = ComboboxBase & ({ multiple?: false; value?: string; defaultValue?: string; onValueChange?: (value: string) => void } | { multiple: true; value?: string[]; defaultValue?: string[]; onValueChange?: (value: string[]) => void });
export declare function Combobox(props: ComboboxProps): React.ReactElement;
export interface FormStep { id?: string; label: string; title?: React.ReactNode; text?: React.ReactNode; content: React.ReactNode; validate?: (data: FormData) => string | void | Promise<string | void> }
export interface FormStepsProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, 'onSubmit'> { steps: FormStep[]; onSubmit?: (data: FormData) => void | Promise<void>; submitLabel?: string; nextLabel?: string; backLabel?: string; done?: React.ReactNode; label?: string }
export declare function FormSteps(props: FormStepsProps): React.ReactElement;
export interface SortableItem { id: string; label?: React.ReactNode; text?: React.ReactNode; name?: string; end?: React.ReactNode; [key: string]: unknown }
export interface SortableListProps extends React.HTMLAttributes<HTMLDivElement> { items: SortableItem[]; onItemsChange?: (items: SortableItem[]) => void; renderItem?: (item: SortableItem) => React.ReactNode; label?: string }
export declare function SortableList(props: SortableListProps): React.ReactElement;
export interface BoardColumn { id: string; title: string; limit?: number; action?: React.ReactNode }
export interface BoardCard { id: string; column: string; title?: React.ReactNode; text?: React.ReactNode; meta?: React.ReactNode; name?: string; [key: string]: unknown }
export interface BoardProps extends React.HTMLAttributes<HTMLDivElement> { columns: BoardColumn[]; cards: BoardCard[]; onCardsChange?: (cards: BoardCard[], moved: { id: string; column: string; index: number }) => void; renderCard?: (card: BoardCard) => React.ReactNode; onCardClick?: (id: string) => void; label?: string; emptyText?: React.ReactNode }
export declare function Board(props: BoardProps): React.ReactElement;
export interface TimelineItem { id: string; title: React.ReactNode; text?: React.ReactNode; time?: React.ReactNode; dateTime?: string; day?: string; icon?: IconName; person?: string; tone?: 'success' | 'warning' | 'destructive'; content?: React.ReactNode }
export interface TimelineProps extends React.HTMLAttributes<HTMLOListElement> { items: TimelineItem[]; label?: string }
export declare function Timeline(props: TimelineProps): React.ReactElement;
export interface ChatMessage { id: string | number; from: 'me' | 'them'; text: string; name?: string; time?: React.ReactNode; status?: React.ReactNode; failed?: boolean; extra?: React.ReactNode;
  /** 'plain' sets an assistant's answer as words on the page, with its name and an AI badge. Only for from: 'them'. Default 'bubble'. */
  kind?: 'bubble' | 'plain';
  /** Draws a ring around it, for example after jumping to a quoted message. */
  marked?: boolean;
  /** Shows text in an outlined box. Set text to the notice, such as "Message deleted". */
  deleted?: boolean }
export interface ChatProps extends Omit<React.HTMLAttributes<HTMLElement>, 'placeholder'> { messages: ChatMessage[]; onSend?: (text: string) => void; typing?: boolean | string; suggestions?: string[]; header?: React.ReactNode; placeholder?: string; label?: string; disabled?: boolean; height?: number | string }
export declare function Chat(props: ChatProps): React.ReactElement;

interface BlockProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> { title?: React.ReactNode; text?: React.ReactNode; /** Default "h2". */ headAs?: 'h2' | 'h3' }
export interface HeroProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> { title: React.ReactNode; text?: React.ReactNode; actions?: React.ReactNode; media?: React.ReactNode; layout?: 'split' | 'below' | 'cover'; /** Picture first, in "split". */ flip?: boolean; animate?: boolean; as?: 'h1' | 'h2' }
export declare function Hero(props: HeroProps): React.ReactElement;
export interface FeatureItem { id?: string; title: React.ReactNode; text: React.ReactNode; media?: React.ReactNode; icon?: IconName; href?: string; linkText?: string }
export interface FeatureGridProps extends BlockProps { items: FeatureItem[]; columns?: 2 | 3 | 4 }
export declare function FeatureGrid(props: FeatureGridProps): React.ReactElement;
export interface PricingPeriod { value: string; label: string; per?: string; note?: React.ReactNode }
export interface PricingPlan { id?: string; name: string; text?: React.ReactNode; price: number | string | Record<string, number | string>; per?: string; features?: React.ReactNode[]; featured?: boolean; note?: React.ReactNode; actionLabel?: string; href?: string; onSelect?: () => void; action?: React.ReactNode }
export interface PricingProps extends BlockProps { plans: PricingPlan[]; periods?: PricingPeriod[]; period?: string; defaultPeriod?: string; onPeriodChange?: (period: string) => void; currency?: string; locale?: string; compare?: { label: string; values: (boolean | string)[] }[]; compareLabel?: string; footnote?: React.ReactNode }
export declare function Pricing(props: PricingProps): React.ReactElement;
export interface TestimonialsProps extends BlockProps { quotes: { id?: string; quote: React.ReactNode; name: string; role?: React.ReactNode; src?: string }[] }
export declare function Testimonials(props: TestimonialsProps): React.ReactElement;
export interface LogoRowProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> { title?: React.ReactNode; logos: { name: string; src?: string; mark?: React.ReactNode; href?: string }[] }
export declare function LogoRow(props: LogoRowProps): React.ReactElement;
export interface FaqProps extends BlockProps { items: { id?: string; question: React.ReactNode; answer: React.ReactNode }[]; action?: React.ReactNode; defaultOpen?: string[] }
export declare function Faq(props: FaqProps): React.ReactElement;
export interface BeforeAfterProps extends Omit<React.HTMLAttributes<HTMLElement>, 'defaultValue'> { before: React.ReactNode; after: React.ReactNode; beforeLabel?: string; afterLabel?: string; defaultValue?: number; ratio?: string; label?: string; caption?: React.ReactNode }
export declare function BeforeAfter(props: BeforeAfterProps): React.ReactElement;
export interface GalleryItem { id?: string | number; src?: string; full?: string; alt: string; /** Width divided by height. */ ratio?: number; caption?: React.ReactNode; media?: React.ReactNode }
export interface GalleryProps extends BlockProps { items: GalleryItem[]; rowHeight?: number }
export declare function Gallery(props: GalleryProps): React.ReactElement;
export interface FooterLink { label: string; href?: string; onClick?: React.MouseEventHandler<HTMLAnchorElement> }
export interface FooterProps extends React.HTMLAttributes<HTMLElement> { brand: React.ReactNode; text?: React.ReactNode; action?: React.ReactNode; columns?: { title: string; links: FooterLink[] }[]; legal?: React.ReactNode; links?: FooterLink[] }
export declare function Footer(props: FooterProps): React.ReactElement;

export interface EdgeGlowProps extends React.HTMLAttributes<HTMLDivElement> { active?: boolean; /** One of the accent names. */ hue?: string; /** 0 to 1, for example microphone loudness. */ level?: number; fullscreen?: boolean; radius?: number | string }
export declare function EdgeGlow(props: EdgeGlowProps): React.ReactElement;
export interface ArcMoveProps extends React.HTMLAttributes<HTMLElement> { /** Same id in a new parent: it flies there. */ id?: string; /** Change it when the element moves inside the same parent. */ place?: string | number; bend?: number; tilt?: number; onArrive?: () => void; as?: string }
export declare class ArcMove extends React.Component<ArcMoveProps> {}
export interface TextMorphProps extends React.HTMLAttributes<HTMLElement> { text: string; as?: string; /** Read each change out. */ live?: boolean }
export declare class TextMorph extends React.Component<TextMorphProps> {}
export interface StaggerProps extends React.HTMLAttributes<HTMLElement> { open?: boolean; from?: 'bottom' | 'top' | 'left' | 'right'; start?: 'first' | 'last'; /** ms between items. Default 45. */ step?: number; appear?: boolean; as?: string; onClosed?: () => void }
export declare function Stagger(props: StaggerProps): React.ReactElement | null;
export interface GenieProps extends React.HTMLAttributes<HTMLDivElement> { open?: boolean; target: React.RefObject<HTMLElement | null>; keepSpace?: boolean; onClosed?: () => void }
export declare function Genie(props: GenieProps): React.ReactElement;
export interface IconSwapProps extends React.HTMLAttributes<HTMLSpanElement> { name: IconName; size?: 'sm' }
export declare function IconSwap(props: IconSwapProps): React.ReactElement;
export interface ExpandSearchProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, 'onSubmit' | 'defaultValue'> { open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void; value?: string; defaultValue?: string; onValueChange?: (text: string) => void; onSubmit?: (text: string) => void; label?: string; placeholder?: string; width?: number | string; side?: 'start' | 'end' }
export declare function ExpandSearch(props: ExpandSearchProps): React.ReactElement;
export interface RingCheckProps extends React.HTMLAttributes<HTMLSpanElement> { state?: 'idle' | 'loading' | 'done'; /** 0 to 1. Without it the ring spins. */ value?: number; label?: string; doneLabel?: string; size?: number }
export declare function RingCheck(props: RingCheckProps): React.ReactElement;

export declare function Kbd(props: React.HTMLAttributes<HTMLElement>): React.ReactElement;

declare global {
  interface Window {
    Detent: {
      Button: typeof Button; Tabs: typeof Tabs; Switch: typeof Switch; Checkbox: typeof Checkbox; Field: typeof Field; Card: typeof Card; Badge: typeof Badge;
      SlidingNumber: typeof SlidingNumber; Toast: typeof Toast; Toaster: typeof Toaster; useToasts: typeof useToasts; Progress: typeof Progress; Stepper: typeof Stepper;
      Loader: typeof Loader; Dock: typeof Dock; KineticText: typeof KineticText; KineticSwap: typeof KineticSwap; Flow: typeof Flow; Icon: typeof Icon;
      Select: typeof Select; RadioGroup: typeof RadioGroup; Slider: typeof Slider; NumberField: typeof NumberField; FileDrop: typeof FileDrop; AccentPicker: typeof AccentPicker; Dialog: typeof Dialog; Sheet: typeof Sheet; Popover: typeof Popover; Menu: typeof Menu; Tooltip: typeof Tooltip; Command: typeof Command; SpotlightNav: typeof SpotlightNav; Breadcrumbs: typeof Breadcrumbs; Pagination: typeof Pagination; Accordion: typeof Accordion; Avatar: typeof Avatar; AvatarGroup: typeof AvatarGroup; Table: typeof Table; Stat: typeof Stat; Alert: typeof Alert; EmptyState: typeof EmptyState; Skeleton: typeof Skeleton; Kbd: typeof Kbd; accents: typeof accents; LabelRows: typeof LabelRows; LineChart: typeof LineChart; BarChart: typeof BarChart; BarList: typeof BarList; DonutChart: typeof DonutChart; ProgressRing: typeof ProgressRing; Sparkline: typeof Sparkline; Heatmap: typeof Heatmap; Reveal: typeof Reveal; CountUp: typeof CountUp; ScrollProgress: typeof ScrollProgress; ScrollStory: typeof ScrollStory; ImageReveal: typeof ImageReveal; Calendar: typeof Calendar; DatePicker: typeof DatePicker; TimeSlots: typeof TimeSlots; Combobox: typeof Combobox; FormSteps: typeof FormSteps; SortableList: typeof SortableList; Board: typeof Board; Timeline: typeof Timeline; Chat: typeof Chat; Hero: typeof Hero; FeatureGrid: typeof FeatureGrid; Pricing: typeof Pricing; Testimonials: typeof Testimonials; LogoRow: typeof LogoRow; Faq: typeof Faq; BeforeAfter: typeof BeforeAfter; Gallery: typeof Gallery; Footer: typeof Footer; EdgeGlow: typeof EdgeGlow; ArcMove: typeof ArcMove; TextMorph: typeof TextMorph; Stagger: typeof Stagger; Genie: typeof Genie; IconSwap: typeof IconSwap; ExpandSearch: typeof ExpandSearch; RingCheck: typeof RingCheck;
      motion: typeof motion; useReducedMotion: typeof useReducedMotion;
    };
  }
}
