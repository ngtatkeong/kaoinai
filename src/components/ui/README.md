# UI Components (`src/components/ui`)

## Overview
Foundational design system primitives and atomic UI components built on top of Radix UI primitives, Lucide React icons, and Tailwind CSS. Provides reusable, accessible, and unstyled/styled building blocks for application views and marketing sections.

## Interface
- `accordion.tsx`: `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`
- `alert-dialog.tsx`: `AlertDialog`, `AlertDialogPortal`, `AlertDialogOverlay`, `AlertDialogTrigger`, `AlertDialogContent`, `AlertDialogHeader`, `AlertDialogFooter`, `AlertDialogTitle`, `AlertDialogDescription`, `AlertDialogAction`, `AlertDialogCancel`
- `alert.tsx`: `Alert`, `AlertTitle`, `AlertDescription`
- `aspect-ratio.tsx`: `AspectRatio`
- `avatar.tsx`: `Avatar`, `AvatarImage`, `AvatarFallback`
- `badge.tsx`: `Badge`, `badgeVariants`
- `breadcrumb.tsx`: `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis`
- `button-group.tsx`: `ButtonGroup`, `ButtonGroupSeparator`, `ButtonGroupText`, `buttonGroupVariants`
- `button.tsx`: `Button`, `buttonVariants`
- `calendar.tsx`: `Calendar`, `CalendarDayButton`
- `card.tsx`: `Card`, `CardHeader`, `CardFooter`, `CardTitle`, `CardAction`, `CardDescription`, `CardContent`
- `carousel.tsx`: `type CarouselApi`, `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext`
- `chart.tsx`: `ChartContainer`, `ChartTooltip`, `ChartTooltipContent`, `ChartLegend`, `ChartLegendContent`, `ChartStyle`, `ChartConfig`
- `checkbox.tsx`: `Checkbox`
- `collapsible.tsx`: `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent`
- `command.tsx`: `Command`, `CommandDialog`, `CommandInput`, `CommandList`, `CommandEmpty`, `CommandGroup`, `CommandItem`, `CommandShortcut`, `CommandSeparator`
- `context-menu.tsx`: `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuCheckboxItem`, `ContextMenuRadioItem`, `ContextMenuLabel`, `ContextMenuSeparator`, `ContextMenuShortcut`, `ContextMenuGroup`, `ContextMenuPortal`, `ContextMenuSub`, `ContextMenuSubContent`, `ContextMenuSubTrigger`, `ContextMenuRadioGroup`
- `dialog.tsx`: `Dialog`, `DialogClose`, `DialogContent`, `DialogDescription`, `DialogFooter`, `DialogHeader`, `DialogOverlay`, `DialogPortal`, `DialogTitle`, `DialogTrigger`
- `drawer.tsx`: `Drawer`, `DrawerPortal`, `DrawerOverlay`, `DrawerTrigger`, `DrawerClose`, `DrawerContent`, `DrawerHeader`, `DrawerFooter`, `DrawerTitle`, `DrawerDescription`
- `dropdown-menu.tsx`: `DropdownMenu`, `DropdownMenuPortal`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuGroup`, `DropdownMenuLabel`, `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`, `DropdownMenuSeparator`, `DropdownMenuShortcut`, `DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent`
- `empty.tsx`: `Empty`, `EmptyHeader`, `EmptyTitle`, `EmptyDescription`, `EmptyContent`, `EmptyMedia`
- `field.tsx`: `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldGroup`, `FieldLegend`, `FieldSeparator`, `FieldSet`, `FieldContent`, `FieldTitle`
- `form.tsx`: `useFormField`, `Form`, `FormItem`, `FormLabel`, `FormControl`, `FormDescription`, `FormMessage`, `FormField`
- `hover-card.tsx`: `HoverCard`, `HoverCardTrigger`, `HoverCardContent`
- `input-group.tsx`: `InputGroup`, `InputGroupAddon`, `InputGroupButton`, `InputGroupText`, `InputGroupInput`, `InputGroupTextarea`
- `input-otp.tsx`: `InputOTP`, `InputOTPGroup`, `InputOTPSlot`, `InputOTPSeparator`
- `input.tsx`: `Input`
- `item.tsx`: `Item`, `ItemMedia`, `ItemContent`, `ItemActions`, `ItemGroup`, `ItemSeparator`, `ItemTitle`, `ItemDescription`, `ItemHeader`, `ItemFooter`
- `kbd.tsx`: `Kbd`, `KbdGroup`
- `label.tsx`: `Label`
- `menubar.tsx`: `Menubar`, `MenubarPortal`, `MenubarMenu`, `MenubarTrigger`, `MenubarContent`, `MenubarGroup`, `MenubarSeparator`, `MenubarLabel`, `MenubarItem`, `MenubarShortcut`, `MenubarCheckboxItem`, `MenubarRadioGroup`, `MenubarRadioItem`, `MenubarSub`, `MenubarSubTrigger`, `MenubarSubContent`
- `navigation-menu.tsx`: `NavigationMenu`, `NavigationMenuList`, `NavigationMenuItem`, `NavigationMenuContent`, `NavigationMenuTrigger`, `NavigationMenuLink`, `NavigationMenuIndicator`, `NavigationMenuViewport`, `navigationMenuTriggerStyle`
- `pagination.tsx`: `Pagination`, `PaginationContent`, `PaginationLink`, `PaginationItem`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis`
- `popover.tsx`: `Popover`, `PopoverTrigger`, `PopoverContent`, `PopoverAnchor`
- `progress.tsx`: `Progress`
- `radio-group.tsx`: `RadioGroup`, `RadioGroupItem`
- `resizable.tsx`: `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle`
- `scroll-area.tsx`: `ScrollArea`, `ScrollBar`
- `select.tsx`: `Select`, `SelectContent`, `SelectGroup`, `SelectItem`, `SelectLabel`, `SelectScrollDownButton`, `SelectScrollUpButton`, `SelectSeparator`, `SelectTrigger`, `SelectValue`
- `separator.tsx`: `Separator`
- `sheet.tsx`: `Sheet`, `SheetTrigger`, `SheetClose`, `SheetContent`, `SheetHeader`, `SheetFooter`, `SheetTitle`, `SheetDescription`
- `sidebar.tsx`: `Sidebar`, `SidebarContent`, `SidebarFooter`, `SidebarGroup`, `SidebarGroupAction`, `SidebarGroupContent`, `SidebarGroupLabel`, `SidebarHeader`, `SidebarInput`, `SidebarInset`, `SidebarMenu`, `SidebarMenuAction`, `SidebarMenuBadge`, `SidebarMenuButton`, `SidebarMenuItem`, `SidebarMenuSkeleton`, `SidebarMenuSub`, `SidebarMenuSubButton`, `SidebarMenuSubItem`, `SidebarProvider`, `SidebarRail`, `SidebarSeparator`, `SidebarTrigger`, `useSidebar`
- `skeleton.tsx`: `Skeleton`
- `slider.tsx`: `Slider`
- `sonner.tsx`: `Toaster`
- `spinner.tsx`: `Spinner`
- `switch.tsx`: `Switch`
- `table.tsx`: `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableHead`, `TableRow`, `TableCell`, `TableCaption`
- `tabs.tsx`: `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`
- `textarea.tsx`: `Textarea`
- `toggle-group.tsx`: `ToggleGroup`, `ToggleGroupItem`
- `toggle.tsx`: `Toggle`, `toggleVariants`
- `tooltip.tsx`: `Tooltip`, `TooltipTrigger`, `TooltipContent`, `TooltipProvider`

## Invariants
- Class name merging MUST use the `cn(...)` utility from `src/lib/utils.ts` combining `clsx` and `tailwind-merge`.
- All accessible overlay primitives (Dialog, AlertDialog, Popover, Tooltip, Sheet) MUST preserve ARIA roles, focus management, and keyboard dismissal semantics from Radix UI.
- All form inputs MUST be compatible with `@hookform/resolvers` and `react-hook-form` via the `FormField` abstraction.

## Side Effects
- DOM Portal injection for modals, dropdowns, tooltips, and toast containers (`document.body` overlay nodes).
- Browser scroll lock during active modal dialog or sheet rendering.

## Verification
- Run: `npm run build`
