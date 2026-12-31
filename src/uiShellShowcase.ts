/**
 * ============================================================================
 * FILE: src/uiShellShowcase.ts
 * PROPERTY: https://raggiesoft.dev/ui-shell (Top-Level Cross-Platform Showcase)
 * STACK: Alpine.js 3 + TypeScript + <rs-ui-shell> Custom Element + Vite SSG
 * LICENSE: MIT License (Copyright (c) 2026 Michael P. Ragsdale / RaggieSoft)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   What does this module do?
 *     1. `renderUiShellBody()` renders the pre-rendered static HTML5 showcase
 *        for `https://raggiesoft.dev/ui-shell`—documenting and demonstrating
 *        the portfolio-wide **RaggieSoft Switchable UI Shell** across:
 *          - **Windows 11 (`x64` & `ARM64` Static `/MT` Win32 C++20)**:
 *            `RaggieSoftStudioShell.hpp` + `RaggieSoftStudioIcons.hpp`
 *          - **Web (`*.raggiesoft.com`) & Hybrid `WebView2`**:
 *            `raggiesoft-ui-shell.js` + `raggiesoft-ui-shell.css` (`<rs-ui-shell>`)
 *          - **macOS & Apple Multiplatform SwiftUI**:
 *            `RaggieSoftUiShell.swift` (`RaggieSoftUiShellCommands` + Container)
 *     2. `bootUiShellShowcase()` hydrates the live `<rs-ui-shell>` interactive
 *        sandbox on `/ui-shell` so visitors can switch live between:
 *          - **Studio Family (`family="studio"`)** vs. **Consumer Zero-Jargon
 *            Family (`family="consumer"`)**
 *          - **Workstation Classic**, **Fluent Compact (`Ctrl+P` / `Ctrl+K`)**,
 *            and **Tabbed Ribbon (`42px` Compact / `76px` Expanded)** + **Focus Mode**
 *          - **Dark**, **Light**, **Warm Sepia**, and **Evening Sepia** palettes
 *        while watching live `ui-preferences.json` (`schemaVersion: 2`) state!
 * ============================================================================
 */

interface DemoShellCommand {
  readonly id: string;
  readonly label: string;
  readonly shortLabel?: string;
  readonly menu: string;
  readonly ribbonTab: string;
  readonly icon: string;
  readonly shortcut?: string;
  readonly tooltip?: string;
  readonly toolbar?: boolean;
  readonly quickStrip?: boolean;
  readonly primary?: boolean;
  readonly separatorBefore?: boolean;
}

interface DemoShellView {
  readonly id: string;
  readonly title: string;
  readonly category?: string;
}

interface DemoPresetConfig {
  readonly key: 'delivery-studio' | 'book-reader' | 'listening-room' | 'backstage';
  readonly family: 'studio' | 'consumer';
  readonly appSlug: string;
  readonly appName: string;
  readonly brandIcon: string;
  readonly workspaceEyebrow: string;
  readonly workspaceHeading: string;
  readonly workspaceSummary: string;
  readonly workspaceCodeOrExcerpt: string;
  readonly statusLeft: string;
  readonly statusRight: string;
  readonly commands: readonly DemoShellCommand[];
  readonly views: readonly DemoShellView[];
}

/**
 * Curated live presets proving how the exact same `<rs-ui-shell>` engine adapts
 * between B2B developer workstations (`family="studio"`) and zero-jargon
 * everyday consumer experiences (`family="consumer"`).
 */
const DEMO_PRESETS: Record<DemoPresetConfig['key'], DemoPresetConfig> = {
  'delivery-studio': {
    key: 'delivery-studio',
    family: 'studio',
    appSlug: 'demo-delivery-studio',
    appName: 'RaggieSoft Delivery Studio',
    brandIcon: 'package-cube',
    workspaceEyebrow: 'Simulated Studio Workstation Canvas • Static /MT Win32 C++20 Parity',
    workspaceHeading: 'delivery-studio.rsdp — Unified Setup, Launchpad & App Shelf Designer',
    workspaceSummary:
      'In Studio apps (family="studio"), the shell exposes technical engineering terminology, compiler shortcuts (F7 Build, F5 Run Setup), target architecture selectors, and multi-DPI procedural vector icons.',
    workspaceCodeOrExcerpt: `[Package]
Name           = RaggieSoft Delivery Studio
WebStubCaption = RaggieSoft Delivery Studio Setup
Version        = 0.1.0
Architecture   = $(ARCH)
BuildUniversal = true

[UI]
WizardLayout   = fluentmica
IconFile       = ..\\..\\..\\assets\\DeliveryStudio.ico`,
    statusLeft: 'Ready • 0 Errors, 0 Warnings (RSG001 Clean-Room Guard Active)',
    statusRight: 'Target: Universal (ARM64 + x64) • Static /MT',
    views: [
      { id: 'view.overview', title: 'General Information & Product Identity', category: 'Views' },
      { id: 'view.files', title: 'Files, Folders & Shortcuts', category: 'Views' },
      { id: 'view.dialogs', title: 'Wizard & Custom Dialog Canvas', category: 'Views' },
      { id: 'view.raggiescript', title: 'RaggieScript (.rssc) Code Editor', category: 'Views' },
      { id: 'view.upgrades', title: 'Upgrades, Patches & Delta Updates', category: 'Views' }
    ],
    commands: [
      { id: 'file.new', label: 'New Project...', shortLabel: 'New', menu: 'File', ribbonTab: 'Project', icon: 'new-file', shortcut: 'Ctrl+N', toolbar: true, quickStrip: true },
      { id: 'file.open', label: 'Open Project or Suite...', shortLabel: 'Open', menu: 'File', ribbonTab: 'Project', icon: 'open-folder', shortcut: 'Ctrl+O', toolbar: true, quickStrip: true },
      { id: 'file.save', label: 'Save Manifest', shortLabel: 'Save', menu: 'File', ribbonTab: 'Project', icon: 'save-disk', shortcut: 'Ctrl+S', toolbar: true, quickStrip: true },
      { id: 'file.wizard', label: 'Guided Project Wizard...', shortLabel: 'Wizard', menu: 'File', ribbonTab: 'Project', icon: 'wizard-compass', toolbar: true },
      { id: 'view.payloads', label: 'Files & Folders', shortLabel: 'Files', menu: 'Project', ribbonTab: 'Authoring', icon: 'folder-add', toolbar: true, quickStrip: true },
      { id: 'view.dialogs', label: 'Wizard & Dialog Canvas', shortLabel: 'Dialogs', menu: 'Project', ribbonTab: 'Authoring', icon: 'dialog-window', toolbar: true, quickStrip: true },
      { id: 'view.script', label: 'RaggieScript (.rssc) Editor', shortLabel: 'Script', menu: 'Project', ribbonTab: 'Authoring', icon: 'script-braces', toolbar: true },
      { id: 'build.validate', label: 'Validate ICE & WCAG 2.2 AA', shortLabel: 'Validate', menu: 'Build', ribbonTab: 'Build & Sign', icon: 'check-shield', shortcut: 'F6', toolbar: true, quickStrip: true },
      { id: 'build.sign', label: 'Configure Authenticode Signing...', shortLabel: 'Signing', menu: 'Build', ribbonTab: 'Build & Sign', icon: 'cert-sign' },
      { id: 'build.compile', label: 'Build MSI + Universal Setup.exe', shortLabel: 'Build All', menu: 'Build', ribbonTab: 'Build & Sign', icon: 'play-build', shortcut: 'F7', toolbar: true, quickStrip: true, primary: true },
      { id: 'tools.sampler', label: 'Launch Dialog Sampler', shortLabel: 'Sampler', menu: 'Tools', ribbonTab: 'Tools & Help', icon: 'ui-layout', toolbar: true },
      { id: 'tools.prism', label: 'Open MSI Prism Inspector', shortLabel: 'MSI Prism', menu: 'Tools', ribbonTab: 'Tools & Help', icon: 'sql-prism', toolbar: true },
      { id: 'help.docs', label: 'Offline F1 Help Viewer', shortLabel: 'F1 Help', menu: 'Help', ribbonTab: 'Tools & Help', icon: 'help', shortcut: 'F1' }
    ]
  },
  'book-reader': {
    key: 'book-reader',
    family: 'consumer',
    appSlug: 'demo-book-reader',
    appName: 'RaggieSoft Book Reader',
    brandIcon: 'book-open',
    workspaceEyebrow: 'Simulated Consumer Reading Room • 1:1:1 Web, Windows & Mac Lockstep',
    workspaceHeading: 'Escape Velocity: Ad Astra — Chapter 1: Orbital Dawn',
    workspaceSummary:
      'In Consumer apps (family="consumer"), technical jargon is replaced 100% with warm, everyday words: "Classic Toolbar", "Compact Bar", "Category Tabs", and "Reading Focus".',
    workspaceCodeOrExcerpt: `The observation deck of USCSS Ad Astra hummed with the steady 0.88G spin of the main habitat ring. Outside the triple-glazed viewport, Jupiter's amber cloud bands turned beneath a sharp ribbon of starlight while the bridge watch traded shift notes over warm mugs of tea.`,
    statusLeft: 'Reading Progress: Chapter 1 • Page 4 of 28',
    statusRight: 'Saved Bookmark • Story Crossroads Ready',
    views: [
      { id: 'shelf.all', title: 'All Books & Novels', category: 'Library' },
      { id: 'shelf.crossroads', title: 'Story Crossroads Interactive Books', category: 'Library' },
      { id: 'reader.bookmarks', title: 'Saved Bookmarks & Reading History', category: 'Reading' }
    ],
    commands: [
      { id: 'library.home', label: 'All Books', shortLabel: 'Library', menu: 'Library', ribbonTab: 'Library', icon: 'home', shortcut: 'Alt+1', toolbar: true, quickStrip: true, primary: true },
      { id: 'library.continue', label: 'Continue Reading', shortLabel: 'Continue', menu: 'Library', ribbonTab: 'Library', icon: 'bookmark', toolbar: true, quickStrip: true },
      { id: 'library.crossroads', label: 'Story Crossroads Books', shortLabel: 'Crossroads', menu: 'Library', ribbonTab: 'Library', icon: 'signpost', toolbar: true, quickStrip: true },
      { id: 'read.chapters', label: 'Chapters & Scenes', shortLabel: 'Chapters', menu: 'Reading', ribbonTab: 'Reading', icon: 'sidebar', shortcut: 'Ctrl+T', toolbar: true, quickStrip: true },
      { id: 'read.bookmarks', label: 'Saved Bookmarks', shortLabel: 'Bookmarks', menu: 'Reading', ribbonTab: 'Reading', icon: 'bookmark', shortcut: 'Ctrl+B', toolbar: true },
      { id: 'read.search', label: 'Find in Book...', shortLabel: 'Find', menu: 'Reading', ribbonTab: 'Reading', icon: 'search', shortcut: 'Ctrl+F', toolbar: true, quickStrip: true },
      { id: 'appearance.theme', label: 'Paper & Color Theme', shortLabel: 'Theme', menu: 'View', ribbonTab: 'Appearance', icon: 'moon-theme', toolbar: true, quickStrip: true },
      { id: 'appearance.font', label: 'Text Size & Typeface', shortLabel: 'Text Size', menu: 'View', ribbonTab: 'Appearance', icon: 'font-aa', toolbar: true },
      { id: 'help.about', label: 'About Book Reader', shortLabel: 'About', menu: 'Help', ribbonTab: 'Appearance', icon: 'help' }
    ]
  },
  'listening-room': {
    key: 'listening-room',
    family: 'consumer',
    appSlug: 'demo-listening-room',
    appName: 'RaggieSoft Engine Room',
    brandIcon: 'audio-waveform',
    workspaceEyebrow: 'Simulated Consumer Music Experience • 1:1:1 Web, Windows C++20 & Mac Lockstep',
    workspaceHeading: 'The Stardust Engine — Hard Reset (1997 Studio Album)',
    workspaceSummary:
      'Listeners switch effortlessly between a traditional menu bar, a clean compact player strip, or category tabs for Music, Listening Stage, Sound Presets, Offline Albums, and Liner Notes—with zero technical terms exposed.',
    workspaceCodeOrExcerpt: `Now Playing: Track 03 — "Signal Over Progress Street" (04:18) • Sound Preset: Warm Vinyl
Synchronized Lyrics: "Streetlamps flicker through the autumn rain / Vintage polysynths warm up the mainstage bus again..."`,
    statusLeft: 'Stopped by Default (Autoplay Off) • Gapless Rock-Opera Prebuffer Ready',
    statusRight: 'Offline Albums • Portable Backup • Album Booklet Available',
    views: [
      { id: 'albums.all', title: 'All Albums & Singles', category: 'Music' },
      { id: 'radio.live', title: 'Engine Room Radio', category: 'Music' },
      { id: 'playlists.hub', title: 'Story & Custom Playlists', category: 'Music' },
      { id: 'stage.fullscreen', title: 'Full-Screen Listening Stage', category: 'Playback' },
      { id: 'booklet.notes', title: 'Digital Album Booklet & Liner Notes', category: 'Companion' }
    ],
    commands: [
      { id: 'music.catalog', label: 'Browse Albums', shortLabel: 'Albums', menu: 'Music', ribbonTab: 'Music', icon: 'cd-disc', toolbar: true, quickStrip: true, primary: true },
      { id: 'music.radio', label: 'Engine Room Radio', shortLabel: 'Radio', menu: 'Music', ribbonTab: 'Music', icon: 'audio-waveform', toolbar: true, quickStrip: true },
      { id: 'music.offline', label: 'Offline Albums & Storage...', shortLabel: 'Offline', menu: 'Music', ribbonTab: 'Music', icon: 'download', toolbar: true, quickStrip: true },
      { id: 'music.saved', label: 'Saved Favorites & Backup...', shortLabel: 'Favorites', menu: 'Music', ribbonTab: 'Music', icon: 'bookmark', toolbar: true },
      { id: 'view.stage', label: 'Full-Screen Listening Stage', shortLabel: 'Stage', menu: 'View', ribbonTab: 'Appearance', icon: 'ui-layout', shortcut: 'F11', toolbar: true, quickStrip: true },
      { id: 'view.appearance', label: 'Visual Theme', shortLabel: 'Theme', menu: 'View', ribbonTab: 'Appearance', icon: 'moon-theme', toolbar: true },
      { id: 'player.lyrics', label: 'Synchronized Lyrics', shortLabel: 'Lyrics', menu: 'Playback', ribbonTab: 'Playback', icon: 'audio-waveform', toolbar: true, quickStrip: true },
      { id: 'player.sound', label: 'Cycle Sound Preset', shortLabel: 'Sound', menu: 'Playback', ribbonTab: 'Playback', icon: 'sliders', toolbar: true },
      { id: 'companion.book', label: 'Read Companion Novel', shortLabel: 'Novel', menu: 'Companion', ribbonTab: 'Companion', icon: 'book-open', toolbar: true, quickStrip: true },
      { id: 'help.search', label: 'Find Songs or Lyrics...', shortLabel: 'Search', menu: 'Help', ribbonTab: 'Companion', icon: 'search', shortcut: 'Ctrl+K' }
    ]
  },
  'backstage': {
    key: 'backstage',
    family: 'consumer',
    appSlug: 'demo-backstage',
    appName: 'RaggieSoft Backstage',
    brandIcon: 'book-open',
    workspaceEyebrow: 'Simulated Consumer Story Companion • 1:1:1 Web, Windows C++20 & Apple Lockstep',
    workspaceHeading: 'Commonwealth Polytechnic Institute (CPI) — Campus & Poly Pass Transit Guide',
    workspaceSummary:
      'Readers explore behind-the-scenes dossiers, Story Arc playlists, Saved Favorites, and one-click companion links to Book Reader and RaggieSoft Engine Room with zero technical jargon.',
    workspaceCodeOrExcerpt: `Archival Dossier: Commonwealth Green & Keystone Bridge (Blacksburg, VA)
Companion Links: Open RaggieSoft Book Reader • Open RaggieSoft Engine Room • Save Archive for Offline Reading`,
    statusLeft: '88 Dossiers & Story Arc Playlists • Saved Favorites Ready',
    statusRight: 'Offline Archive • Portable Backup • Companion Switcher Active',
    views: [
      { id: 'archive.home', title: 'Backstage Archive Home', category: 'Archive' },
      { id: 'archive.arcs', title: 'Story Arc Reading Playlists', category: 'Archive' },
      { id: 'collections.rachel', title: 'The Rachel Narrative Dossiers', category: 'Collections' },
      { id: 'collections.katie', title: 'Katie & Nathaniel Dossiers', category: 'Collections' },
      { id: 'collections.aubrie', title: 'The Eleventh Child Files', category: 'Collections' }
    ],
    commands: [
      { id: 'bs.home', label: 'Archive Home', shortLabel: 'Archive', menu: 'Library', ribbonTab: 'Archive', icon: 'home', toolbar: true, quickStrip: true, primary: true },
      { id: 'bs.arcs', label: 'Story Arc Playlists', shortLabel: 'Story Arcs', menu: 'Library', ribbonTab: 'Archive', icon: 'signpost', toolbar: true, quickStrip: true },
      { id: 'bs.favorites', label: 'Saved Favorites & Backup...', shortLabel: 'Favorites', menu: 'Library', ribbonTab: 'Archive', icon: 'bookmark', toolbar: true, quickStrip: true },
      { id: 'bs.offline', label: 'Save Archive for Offline Reading', shortLabel: 'Save Offline', menu: 'Library', ribbonTab: 'Archive', icon: 'download', toolbar: true },
      { id: 'bs.appearance', label: 'Appearance & Color Palette...', shortLabel: 'Appearance', menu: 'View', ribbonTab: 'Appearance', icon: 'moon-theme', toolbar: true, quickStrip: true },
      { id: 'comp.books', label: 'Open RaggieSoft Book Reader', shortLabel: 'Book Reader', menu: 'Companion', ribbonTab: 'Companion', icon: 'book-open', toolbar: true, quickStrip: true },
      { id: 'comp.music', label: 'Open RaggieSoft Engine Room', shortLabel: 'Engine Room', menu: 'Companion', ribbonTab: 'Companion', icon: 'audio-waveform', toolbar: true, quickStrip: true },
      { id: 'bs.search', label: 'Find Dossiers & Guides...', shortLabel: 'Search', menu: 'Help', ribbonTab: 'Companion', icon: 'search', shortcut: 'Ctrl+F' }
    ]
  }
};

/**
 * Renders the complete static HTML5 body for `/ui-shell` (`https://raggiesoft.dev/ui-shell`).
 */
export function renderUiShellBody(): string {
  return `
    <section class="hero" aria-labelledby="ui-shell-hero">
      <span class="eyebrow">Top-Level Cross-Platform Showcase • Windows C++20 • Web &amp; WebView2 • macOS SwiftUI</span>
      <h1 id="ui-shell-hero">RaggieSoft Switchable UI Shell — One Adaptive Chrome Across Windows, Web &amp; Mac</h1>
      <p class="lead">
        Inspired by LibreOffice's <em>View &rarr; User Interface...</em> chooser and classic desktop engineering craft, the
        <strong>RaggieSoft Switchable UI Shell</strong> replaces prototype button rows across all <strong>8 RaggieSoft Studio
        workstations</strong> and all <strong>5 RaggieSoft Consumer apps</strong> with three live-switchable layouts—<strong>Workstation
        Classic</strong>, <strong>Fluent Compact (<code>Ctrl+P</code> / <code>Ctrl+K</code> / <code>&#8984;K</code>)</strong>, and
        <strong>Tabbed Ribbon (<code>42px</code> Compact &amp; <code>76px</code> Expanded)</strong>—plus distraction-free
        <strong>Focus Mode (<code>F11</code> / <code>&#8963;&#8984;F</code>)</strong>.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="#ui-shell-playground">Try Live Interactive Shell Below &darr;</a>
        <a class="btn btn-outline" href="/ui-shell/llms-ui-shell.txt">Cold-Start Spec (llms-ui-shell.txt)</a>
        <a class="btn btn-outline" href="https://books.raggiesoft.com/library">Live Consumer: Book Reader</a>
        <a class="btn btn-outline" href="https://music.raggiesoft.com">Live Consumer: RaggieSoft Engine Room</a>
        <a class="btn btn-outline" href="https://backstage.raggiesoft.com">Live Consumer: Backstage</a>
        <a class="btn btn-outline" href="https://raggiesoftstudio.com/delivery-studio">Studio Flagship: Delivery Studio</a>
      </div>
    </section>

    <section id="ui-shell-playground" aria-labelledby="playground-heading" style="margin-bottom: 2.5rem;">
      <span class="eyebrow">Live Custom Element Sandbox • Powered by Production raggiesoft-ui-shell.{js,css}</span>
      <h2 id="playground-heading" style="margin-top: 0.25rem;">Interactive Switchable UI Shell Playground</h2>
      <p>
        Every button below drives a real, live <code>&lt;rs-ui-shell&gt;</code> instance inside the preview frame. Toggle between
        <strong>Studio (<code>family="studio"</code>)</strong> and <strong>Consumer Zero-Jargon (<code>family="consumer"</code>)</strong>
        presets, switch UI modes or Ribbon density without reloading, press <strong>Quick Jump</strong> or <strong>UI Chooser Modal...</strong>,
        and inspect the cross-platform <code>ui-preferences.json</code> payload in real time.
      </p>

      <div class="ui-shell-control-deck" role="region" aria-label="Interactive UI Shell Sandbox Controls">
        <div class="ui-shell-control-row">
          <span class="ui-shell-control-label" id="preset-group-label">1. App Family &amp; Preset:</span>
          <div class="btn-row" role="group" aria-labelledby="preset-group-label">
            <button type="button" class="btn btn-primary" data-shell-preset="delivery-studio" aria-pressed="true">
              Studio: Delivery Studio
            </button>
            <button type="button" class="btn btn-outline" data-shell-preset="book-reader" aria-pressed="false">
              Consumer: Book Reader (Zero Jargon)
            </button>
            <button type="button" class="btn btn-outline" data-shell-preset="listening-room" aria-pressed="false">
              Consumer: RaggieSoft Engine Room (Zero Jargon)
            </button>
            <button type="button" class="btn btn-outline" data-shell-preset="backstage" aria-pressed="false">
              Consumer: Backstage (Zero Jargon)
            </button>
          </div>
        </div>

        <div class="ui-shell-control-row">
          <span class="ui-shell-control-label" id="mode-group-label">2. Live UI Mode:</span>
          <div class="btn-row" role="group" aria-labelledby="mode-group-label">
            <button type="button" class="btn btn-outline" data-shell-mode="workstation_classic" aria-pressed="false">
              <span data-mode-label="classic">Workstation Classic</span>
            </button>
            <button type="button" class="btn btn-primary" data-shell-mode="fluent_compact" aria-pressed="true">
              <span data-mode-label="compact">Fluent Compact</span>
            </button>
            <button type="button" class="btn btn-outline" data-shell-mode="tabbed_ribbon_compact" aria-pressed="false">
              <span data-mode-label="ribbon-compact">Tabbed Ribbon (42px)</span>
            </button>
            <button type="button" class="btn btn-outline" data-shell-mode="tabbed_ribbon_expanded" aria-pressed="false">
              <span data-mode-label="ribbon-expanded">Tabbed Ribbon (76px)</span>
            </button>
            <button type="button" class="btn btn-outline" data-shell-action="quick-jump">
              Quick Jump
            </button>
            <button type="button" class="btn btn-outline" data-shell-action="chooser">
              UI Chooser Modal...
            </button>
            <button type="button" class="btn btn-outline" data-shell-action="focus" aria-pressed="false">
              Toggle Focus Mode
            </button>
          </div>
        </div>

        <div class="ui-shell-control-row">
          <span class="ui-shell-control-label" id="palette-group-label">3. Surface Palette:</span>
          <div class="btn-row" role="group" aria-labelledby="palette-group-label">
            <button type="button" class="btn btn-primary" data-shell-palette="dark" aria-pressed="true">Dark Workstation</button>
            <button type="button" class="btn btn-outline" data-shell-palette="light" aria-pressed="false">Light Paper</button>
            <button type="button" class="btn btn-outline" data-shell-palette="sepia" aria-pressed="false">Warm Sepia</button>
            <button type="button" class="btn btn-outline" data-shell-palette="dark-sepia" aria-pressed="false">Evening Sepia</button>
          </div>
        </div>
      </div>

      <div id="ui-shell-demo-window" class="ui-shell-demo-window" data-demo-palette="dark">
        <rs-ui-shell
          id="rs-demo-shell"
          family="studio"
          app-slug="demo-delivery-studio"
          app-name="RaggieSoft Delivery Studio"
          brand-icon="package-cube"
          default-mode="fluent_compact"
          data-rs-shell-theme="dark"
        ></rs-ui-shell>

        <div class="ui-shell-demo-workspace">
          <div class="ui-shell-demo-main">
            <span class="eyebrow" id="demo-ws-eyebrow">Simulated Studio Workstation Canvas • Static /MT Win32 C++20 Parity</span>
            <h3 id="demo-ws-heading" style="margin-top: 0.2rem;">delivery-studio.rsdp — Unified Setup, Launchpad &amp; App Shelf Designer</h3>
            <p id="demo-ws-summary">
              In Studio apps (<code>family="studio"</code>), the shell exposes technical engineering terminology, compiler shortcuts
              (<code>F7</code> Build, <code>F5</code> Run Setup), target architecture selectors, and multi-DPI procedural vector icons.
            </p>
            <pre class="code-block" id="demo-ws-code" style="margin: 0.75rem 0 0;">[Package]
Name           = RaggieSoft Delivery Studio
WebStubCaption = RaggieSoft Delivery Studio Setup
Version        = 0.1.0
Architecture   = $(ARCH)
BuildUniversal = true

[UI]
WizardLayout   = fluentmica
IconFile       = ..\\..\\..\\assets\\DeliveryStudio.ico</pre>
          </div>

          <aside class="ui-shell-demo-telemetry" aria-label="Live Shell State and Sync Payload">
            <span class="eyebrow">Live Event &amp; Sync Inspector</span>
            <p id="demo-last-event" class="ui-shell-event-pill" aria-live="polite">
              Ready — click any menu item, toolbar icon, Ribbon tab, or Quick Jump command above.
            </p>
            <pre class="code-block" id="demo-prefs-json" style="margin: 0; font-size: 0.78rem;">{
  "schemaVersion": 2,
  "suiteDefaultUiMode": "fluent_compact",
  "consumerDefaultUiMode": "fluent_compact",
  "ribbonExpanded": false,
  "perToolOverrides": {}
}</pre>
          </aside>
        </div>

        <div class="ui-shell-demo-statusbar" role="status" aria-live="polite">
          <span id="demo-status-left">Ready • 0 Errors, 0 Warnings (RSG001 Clean-Room Guard Active)</span>
          <span id="demo-status-right">Target: Universal (ARM64 + x64) • Static /MT</span>
        </div>
      </div>
    </section>

    <section aria-labelledby="platforms-heading">
      <span class="eyebrow">Three Native &amp; Web Stacks • Zero Bloated Frameworks • 100% Keyboard &amp; Screen-Reader Parity</span>
      <h2 id="platforms-heading" style="margin-top: 0.25rem;">Cross-Platform Engineering Architecture</h2>
      <div class="card-grid">
        <article class="card" style="border: 2px solid var(--primary);">
          <div>
            <span class="eyebrow">Platform 1 • Windows 11 x64 &amp; ARM64 • Zero External DLLs</span>
            <h3>Static <code>/MT</code> Win32 C++20 (<code>RaggieSoftStudioShell.hpp</code>)</h3>
            <p>
              Header-only native Win32 shell paired with <strong><code>RaggieSoftStudioIcons.hpp</code></strong> (40 procedural GDI+
              vector icons rendered into crisp 32-bit premultiplied ARGB <code>HIMAGELIST</code> strips across <code>100%..250%</code>
              <code>WM_DPICHANGED</code> scaling). Includes owner-drawn Dark/Light/High-Contrast <code>MenuBarStrip</code>,
              <code>MiniToolbarStrip</code> (<code>28px</code>), <code>StatusBarStrip</code> (<code>24px</code>), hosted Win32
              <code>COMBOBOX</code> slots, in-memory modal <code>Ctrl+P</code>/<code>Ctrl+K</code> Quick Jump &amp; UI Chooser dialogs,
              and instant cross-process live sync via <code>RegisterWindowMessageW</code> (<code>HWND_BROADCAST</code>).
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="https://raggiesoftstudio.com/delivery-studio">Flagship: Delivery Studio &rarr;</a>
            <a class="btn btn-outline" href="/ui-shell/llms-ui-shell.txt">Read C++20 API Spec</a>
          </div>
        </article>

        <article class="card" style="border: 2px solid var(--primary);">
          <div>
            <span class="eyebrow">Platform 2 • Browser Subdomains &amp; Windows Hybrid WebView2</span>
            <h3>Framework-Agnostic Custom Element (<code>&lt;rs-ui-shell&gt;</code>)</h3>
            <p>
              Zero-dependency Vanilla ES2022 + CSS Custom Element (<code>raggiesoft-ui-shell.{js,css}</code>) mounting cleanly inside
              PHP 8.5 SSR (<em>Book Reader</em>), SvelteKit 2 (<em>RaggieSoft Engine Room</em>), Web Awesome PWA (<em>Backstage</em>),
              Fluent UI WC (<em>Launcher</em>), and TypeScript (<em>StoreTrainer</em>). Implements WAI-ARIA <code>menubar</code>,
              <code>toolbar</code>, and <code>tablist</code> roving <code>tabindex</code>, collapses cleanly below <code>768px</code>
              into our single-hamburger mobile drawer, and bridges <code>window.chrome.webview</code> in hybrid Windows apps directly to
              <code>%LOCALAPPDATA%\\RaggieSoft\\ui-preferences.json</code> and native Win32 <code>F11</code> fullscreen!
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="https://books.raggiesoft.com/library">Pilot: Web Book Reader &rarr;</a>
            <a class="btn btn-outline" href="/shell/raggiesoft-ui-shell.js">Inspect ES2022 Source</a>
          </div>
        </article>

        <article class="card" style="border: 2px solid var(--primary);">
          <div>
            <span class="eyebrow">Platform 3 • macOS, iPadOS, iOS, visionOS &amp; tvOS (RaggieSoft Engine Room)</span>
            <h3>Native Apple HIG SwiftUI (<code>RaggieSoftUiShell.swift</code>)</h3>
            <p>
              Respects Apple Human Interface Guidelines by keeping macOS's native top-of-screen system Menu Bar intact via
              SwiftUI <code>.commands { RaggieSoftUiShellCommands(...) }</code> while live-switching the in-window Mac toolbar
              chrome (<code>RaggieSoftUiShellContainer</code>) between <strong>Classic Toolbar</strong>, <strong>Compact Bar
              (<code>&#8984;K</code>)</strong>, <strong>Category Tabs</strong>, and <strong>Reading Focus
              (<code>&#8963;&#8984;F</code>)</strong>. Synchronizes across open Mac apps via
              <code>~/Library/Application Support/RaggieSoft/ui-preferences.json</code> + <code>DistributedNotificationCenter</code>.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-outline" href="https://books.raggiesoft.com">1:1:1 Book Reader Sync</a>
            <a class="btn btn-outline" href="/repositories">Browse Source Repos</a>
          </div>
        </article>

        <article class="card" style="border: 2px solid var(--primary);">
          <div>
            <span class="eyebrow">Platform 4 • Linux x86_64 &amp; aarch64 • All Window Managers &amp; Compositors</span>
            <h3>All-WM Linux C++20 SDK (<code>RaggieSoftLinuxShell.hpp</code>)</h3>
            <p>
              Engineered for <strong>every Linux window manager</strong>—including tiling &amp; standalone WMs
              (<code>Hyprland</code>, <code>Sway</code>, <code>i3</code>, <code>bspwm</code>, <code>dwm</code>, <code>Openbox</code>,
              <code>IceWM</code>) where no desktop global-menu panel or CSD headerbar exists (<code>RSG-LINUX-WM-001</code>), as well
              as <code>KDE Plasma</code>, <code>GNOME</code>, <code>COSMIC</code>, <code>XFCE</code>, and <code>MATE</code>. Keeps the
              in-window Switchable UI Shell active everywhere, syncs via <code>$XDG_CONFIG_HOME/raggiesoft/ui-preferences.json</code>,
              and emits canonical <code>GTK4</code> <code>GMenu</code> + <code>KDE KXmlGui</code> XML!
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-outline" href="/ui-shell/llms-ui-shell.txt">Linux All-WM Spec</a>
            <a class="btn btn-outline" href="/repositories">Browse Source Repos</a>
          </div>
        </article>
      </div>
    </section>

    <section aria-labelledby="v0100-native-tour-heading">
      <span class="eyebrow">Shipped in v0.1.0 • Real Native Win32 C++20 Captures &amp; 11 Multi-DPI .ico Assets</span>
      <h2 id="v0100-native-tour-heading" style="margin-top: 0.25rem;">v0.1.0 Visual Tour: Convertible UI Modes &amp; Custom Windows 11 Icon Suite</h2>
      <p>
        Captured directly from the shipping static <code>/MT</code> Win32 C++20 executables in <strong>RaggieSoft Delivery Studio
        <code>v0.1.0</code></strong> and <strong>RaggieSoft Prism <code>v0.1.0</code></strong>—opening maximized by default
        (<code>SW_SHOWMAXIMIZED</code>), enforcing <code>&amp;Help</code> as the rightmost menu across every tool, and embedding
        7-frame (<code>16px</code>&ndash;<code>256px</code>) 32-bit ARGB icons across all 13 executables and Explorer document types:
      </p>
      <div class="lab-grid-2x2">
        <article class="card">
          <a href="https://assets.raggiesoft.com/desktop-apps/windows/apps/installer-studio/screenshots/v0100-ide-classic-ui.png" target="_blank" rel="noopener">
            <img src="https://assets.raggiesoft.com/desktop-apps/windows/apps/installer-studio/screenshots/v0100-ide-classic-ui.png"
                 alt="InstallerStudio.exe v0.1.0 in Mode 1 Workstation Classic showing Dark Menu Bar, grouped multi-DPI vector icon toolbar, Royal Cobalt Build split-button, flush 28px Features mini-toolbar, and 24px status bar."
                 loading="lazy" style="width: 100%; height: auto; border-radius: 6px; margin-bottom: 0.75rem;" />
          </a>
          <span class="eyebrow">Mode 1 • Workstation Classic</span>
          <h3>Owner-Drawn Menu Bar + Multi-DPI Vector Icon Toolbar</h3>
          <p>
            Replaces wide text-button grids with crisp DPI-scaled vector icons, vertical group dividers, split-dropdown build
            actions, flush <code>28px</code> in-pane mini-toolbars, and a clickable <code>24px</code> status bar.
          </p>
        </article>

        <article class="card">
          <a href="https://assets.raggiesoft.com/desktop-apps/windows/apps/installer-studio/screenshots/v0100-ide-compact-ui.png" target="_blank" rel="noopener">
            <img src="https://assets.raggiesoft.com/desktop-apps/windows/apps/installer-studio/screenshots/v0100-ide-compact-ui.png"
                 alt="InstallerStudio.exe v0.1.0 in Mode 2 Fluent Compact showing inline menu bar, centered Ctrl+P Quick Jump command search pill, and slim 38px command strip."
                 loading="lazy" style="width: 100%; height: auto; border-radius: 6px; margin-bottom: 0.75rem;" />
          </a>
          <span class="eyebrow">Mode 2 • Fluent Compact (<code>Ctrl+P</code>)</span>
          <h3>Unified Menu Row + Centered Quick Jump Search</h3>
          <p>
            Folds top menus and instant keyboard view/command search (<code>Ctrl+P</code>) into one compact row above a
            <code>38px</code> action strip so tree hierarchies and code editors get maximum vertical screen space.
          </p>
        </article>

        <article class="card">
          <a href="https://assets.raggiesoft.com/desktop-apps/windows/apps/installer-studio/screenshots/v0100-ide-ribbon-ui.png" target="_blank" rel="noopener">
            <img src="https://assets.raggiesoft.com/desktop-apps/windows/apps/installer-studio/screenshots/v0100-ide-ribbon-ui.png"
                 alt="InstallerStudio.exe v0.1.0 in Mode 3 Tabbed Ribbon showing LibreOffice-style Home, Wizards, Packaging, RaggieScript, and Help category tabs with expanded 76px labeled vector command buttons."
                 loading="lazy" style="width: 100%; height: auto; border-radius: 6px; margin-bottom: 0.75rem;" />
          </a>
          <span class="eyebrow">Mode 3 • Tabbed Ribbon (<code>42px</code> / <code>76px</code>)</span>
          <h3>Toggleable Simplified &amp; Expanded Category Ribbon</h3>
          <p>
            Organizes authoring, wizards, packaging, signing, and scripting commands into clean category tabs—toggleable in one
            click between a <code>42px</code> single-row strip and <code>76px</code> labeled icon tiles.
          </p>
        </article>

        <article class="card">
          <a href="https://assets.raggiesoft.com/desktop-apps/windows/apps/installer-studio/screenshots/v0100-icon-suite-sheet.png" target="_blank" rel="noopener">
            <img src="https://assets.raggiesoft.com/desktop-apps/windows/apps/installer-studio/screenshots/v0100-icon-suite-sheet.png"
                 alt="Complete 11-asset multi-DPI (16px to 256px 32-bit ARGB) Windows 11 .ico suite for InstallerStudio, SetupWizard, MsiPrism, DialogSampler, SelfExtractor, RsPatch, RsUpdate, HelpViewer, and .rsip, .rsis, and .rssc Explorer documents."
                 loading="lazy" style="width: 100%; height: auto; border-radius: 6px; margin-bottom: 0.75rem;" />
          </a>
          <span class="eyebrow">11 Bespoke 7-Frame ARGB <code>.ico</code> Assets</span>
          <h3>100% Custom App &amp; Explorer Document Icons</h3>
          <p>
            Every executable (<code>RT_GROUP_ICON &ge; 1</code> enforced in <code>rsdtests.exe</code>) and every registered
            file type (<code>.rsdp</code>, <code>.rsds</code>, <code>.rssc</code>) carries crisp <code>16px</code>&ndash;<code>256px</code>
            Windows 11 artwork—zero generic Windows placeholder icons anywhere.
          </p>
        </article>
      </div>
      <div class="btn-row" style="margin-top: 1rem;">
        <a class="btn btn-primary" href="https://raggiesoftstudio.com/delivery-studio#gallery">Visual Tour on raggiesoftstudio.com/delivery-studio &rarr;</a>
        <a class="btn btn-outline" href="https://raggiesoftstudio.com/products">All 8 Studio Products</a>
      </div>
    </section>

    <section aria-labelledby="vocabulary-heading">
      <span class="eyebrow">Dual-Audience UX Discipline • Technical Precision for Developers, Warm Clarity for Everyday Readers</span>
      <h2 id="vocabulary-heading" style="margin-top: 0.25rem;">Studio vs. Consumer Vocabulary Gate</h2>
      <p>
        One shared UI Shell engine powers both product families while enforcing a strict copy boundary: <strong>RaggieSoft Studio</strong>
        uses exact engineering labels, whereas <strong>RaggieSoft Consumer</strong> properties never expose developer jargon
        (no <em>Workstation</em>, <em>Fluent</em>, <em>76px</em>, <em>WCAG</em>, <em>ARM64</em>, or <em>localStorage</em> in consumer UI).
      </p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Shell Surface / Control</th>
              <th scope="col">RaggieSoft Studio (<code>family="studio"</code>)</th>
              <th scope="col">RaggieSoft Consumer (<code>family="consumer"</code>)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Mode 1 (Traditional)</th>
              <td><strong>Workstation Classic</strong> (Menu Bar + 28px Icon Toolbar)</td>
              <td><strong>Classic Toolbar</strong> (Familiar top menus &amp; icon buttons)</td>
            </tr>
            <tr>
              <th scope="row">Mode 2 (Modern Default)</th>
              <td><strong>Fluent Compact</strong> (Unified Bar + <code>Ctrl+P</code> Quick Jump)</td>
              <td><strong>Compact Bar</strong> (Slim bar with <code>Ctrl+K</code> Quick Search)</td>
            </tr>
            <tr>
              <th scope="row">Mode 3 (Categorized)</th>
              <td><strong>Tabbed Ribbon</strong> (<code>42px</code> Compact Strip &amp; <code>76px</code> Expanded Tiles)</td>
              <td><strong>Category Tabs</strong> (Compact or Large Labeled Buttons by Activity)</td>
            </tr>
            <tr>
              <th scope="row">Distraction-Free Toggle</th>
              <td><strong>Focus Mode (<code>F11</code>)</strong> — Maximizes code, AST, or dialog canvas</td>
              <td><strong>Reading Focus (<code>F11</code> / <code>&#8963;&#8984;F</code>)</strong> — Hides toolbars while reading</td>
            </tr>
            <tr>
              <th scope="row">Switcher Dialog Entry</th>
              <td><em>View &rarr; User Interface...</em> (Apply to Tool vs. All Studio Apps)</td>
              <td><em>View &rarr; Layout Style...</em> (Use in App vs. Use Across All RaggieSoft Apps)</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section aria-labelledby="menu-order-heading">
      <span class="eyebrow">Enforced Across All Properties (RSG-MENU-ORDER) • Apple HIG, Windows UX, Linux GNOME/KDE &amp; IBM CUA</span>
      <h2 id="menu-order-heading" style="margin-top: 0.25rem;">Canonical Cross-Platform Menu Bar Ordering</h2>
      <p>
        Every RaggieSoft menu bar—across pure Win32 C++20, Web/PWA Custom Elements, hybrid <code>WebView2</code>, and native macOS
        SwiftUI—deterministically sorts top-level menus into standardized operating-system positions so <code>View</code>
        <strong>never</strong> renders after domain menus or <code>Help</code>, and <code>Help</code> is <strong>100% guaranteed to
        remain rightmost</strong> (enforced fatally at deploy time by <code>jenna-sync.sh</code>):
      </p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Platform Standard</th>
              <th scope="col">Canonical Left-to-Right Menu Sequence</th>
              <th scope="col">RaggieSoft Enforcement Mechanism</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Apple Human Interface Guidelines (macOS &amp; iPadOS)</th>
              <td><code>(App Name) &rarr; File &rarr; Edit &rarr; Format &rarr; View &rarr; [App-Specific] &rarr; Window &rarr; Help</code></td>
              <td><code>RaggieSoftUiShellCommands</code> injects Layout Style, <code>&#8984;K</code> Quick Search, and <code>&#8963;&#8984;F</code> Focus directly into Apple's native <strong><code>View</code></strong> menu via <code>CommandGroup(after: .toolbar)</code>.</td>
            </tr>
            <tr>
              <th scope="row">Microsoft Windows UX Guidelines (Win32 / WinUI)</th>
              <td><code>File &rarr; Edit &rarr; View &rarr; [App-Specific] &rarr; Tools &rarr; Window &rarr; Help</code></td>
              <td><code>StudioShellHost::CanonicalMenuOrderRank</code> runs <code>std::stable_sort</code> (<code>10..100</code>) and merges <code>Appearance</code> into <code>View</code> (<code>30</code>), locking <code>Help</code> at <code>100</code>.</td>
            </tr>
            <tr>
              <th scope="row">Web / PWA &amp; Hybrid WebView</th>
              <td><code>File / Library &rarr; Edit &rarr; View &rarr; Go &rarr; [App-Specific] &rarr; Tools &rarr; Settings &rarr; Window &rarr; Help</code></td>
              <td><code>buildCanonicalMenuGroups()</code> in <code>raggiesoft-ui-shell.js</code> + build-time <code>verify-ui-shell-compliance.mjs</code> gate across <code>prerender.mjs</code> &amp; <code>jenna-sync.sh</code>.</td>
            </tr>
            <tr>
              <th scope="row">Linux — All Window Managers (<code>i3</code>, <code>Sway</code>, <code>Hyprland</code>, <code>KDE</code>, <code>GNOME</code>, <code>XFCE</code>, <code>COSMIC</code>)</th>
              <td><code>File / Library &rarr; Edit &rarr; View &rarr; Go &rarr; [App-Specific] &rarr; Tools &rarr; Settings &rarr; Window &rarr; Help</code></td>
              <td><code>LinuxShellHost</code> (<code>RaggieSoftLinuxShell.hpp</code>) keeps in-window chrome active on tiling/frameless WMs (<code>RSG-LINUX-WM-001</code>), exports optional <code>DBusMenu</code> on Plasma/MATE/XFCE, and gates <code>CMake</code> / <code>build-and-verify.sh</code>.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section aria-labelledby="rollout-heading">
      <span class="eyebrow">Portfolio-Wide Adoption • 8 Studio Tools + 6 Consumer Apps</span>
      <h2 id="rollout-heading" style="margin-top: 0.25rem;">Portfolio Adoption &amp; Shared Preference Schema (<code>schemaVersion: 2</code>)</h2>
      <div class="lab-grid-2x2">
        <article class="card">
          <div>
            <span class="eyebrow">Phase 1 Pilots Live • Suite-Wide Rollout Ready</span>
            <h3>14 Interactive Products Standardized</h3>
            <p>
              <strong>Production Rollouts Shipped:</strong> <strong>RaggieSoft Delivery Studio <code>v0.1.0</code></strong> &amp;
              <strong>RaggieSoft Prism <code>v0.1.0</code></strong> (native static <code>/MT</code> Win32 C++20 IDEs opening
              <code>SW_SHOWMAXIMIZED</code> by default with <code>&amp;Help</code> rightmost + bespoke multi-DPI Windows 11 icons
              including <code>.rsdp</code>/<code>.rsds</code>/<code>.rssc</code> document icons), plus all four companion creative &amp;
              language properties—<strong>RaggieSoft Book Reader</strong>, <strong>RaggieSoft Engine Room</strong>,
              <strong>RaggieSoft Backstage</strong>, and <strong>Lexicòn Valdauràn</strong> (<code>459</code> headwords &times;
              <code>9</code> languages)—in <code>1:1:1</code> lockstep across Web/PWA (<code>valdaura.raggiesoft.com/learn/lexicon</code>),
              Windows (<code>BookReader.exe</code>, <code>ListeningRoom.exe</code>, <code>Backstage.exe</code>, &amp; .NET 11
              <code>LexiconValdauran.exe</code>), and Apple multiplatform SwiftUI (<code>macOS</code>, <code>iOS</code>/<code>iPadOS</code>,
              <code>visionOS</code>, and <code>tvOS</code> for <em>RaggieSoft Engine Room</em>)!
            </p>
            <p>
              <strong>Ready for Remaining Portfolio:</strong> Help Studio, Accessibility Studio, Document Studio, Training Studio,
              Localization Studio, Publishing Studio, Audio Studio, RaggieSoft Launcher, and
              StoreTrainer. (Editorial sites like <code>raggiesoft.com</code> and <code>michaelpragsdale.com</code> intentionally keep
              their slim single-row site headers.)
            </p>
          </div>
        </article>

        <article class="card">
          <div>
            <span class="eyebrow">Cross-Process Sync • Windows, Web &amp; macOS</span>
            <h3>Canonical <code>ui-preferences.json</code> Contract</h3>
            <p>
              Stored at <code>%LOCALAPPDATA%\\RaggieSoft\\ui-preferences.json</code> on Windows,
              <code>~/Library/Application Support/RaggieSoft/ui-preferences.json</code> on macOS, and mirrored to
              <code>.raggiesoft.com</code> + <code>BroadcastChannel</code> on the Web:
            </p>
            <pre class="code-block" style="margin: 0.5rem 0 0; font-size: 0.8rem;">{
  "schemaVersion": 2,
  "suiteDefaultUiMode": "fluent_compact",
  "consumerDefaultUiMode": "fluent_compact",
  "ribbonExpanded": false,
  "perToolOverrides": {
    "delivery-studio": "workstation_classic",
    "book-reader": "tabbed_ribbon"
  }
}</pre>
          </div>
        </article>
      </div>
    </section>
  `;
}

/**
 * Hydrates the interactive `/ui-shell` playground whenever `/ui-shell` is active in the browser.
 */
export function bootUiShellShowcase(): void {
  const demoWindow = document.getElementById('ui-shell-demo-window');
  const shellEl = document.getElementById('rs-demo-shell') as (HTMLElement & {
    setConfig?: (cfg: Record<string, unknown>) => void;
    getActiveMode?: () => string;
    setMode?: (mode: string, opts?: Record<string, unknown>) => void;
    setFocusMode?: (enabled: boolean) => void;
    openQuickJumpModal?: () => void;
    openChooserModal?: () => void;
  }) | null;

  if (!demoWindow || !shellEl) {
    return;
  }

  let activePresetKey: DemoPresetConfig['key'] = 'delivery-studio';
  let focusActive = false;

  const eyebrowEl = document.getElementById('demo-ws-eyebrow');
  const headingEl = document.getElementById('demo-ws-heading');
  const summaryEl = document.getElementById('demo-ws-summary');
  const codeEl = document.getElementById('demo-ws-code');
  const statusLeftEl = document.getElementById('demo-status-left');
  const statusRightEl = document.getElementById('demo-status-right');
  const lastEventEl = document.getElementById('demo-last-event');
  const prefsJsonEl = document.getElementById('demo-prefs-json');

  const classicLbl = document.querySelector('[data-mode-label="classic"]');
  const compactLbl = document.querySelector('[data-mode-label="compact"]');
  const ribbonCompactLbl = document.querySelector('[data-mode-label="ribbon-compact"]');
  const ribbonExpandedLbl = document.querySelector('[data-mode-label="ribbon-expanded"]');

  function readLivePrefs(): { ribbonExpanded?: boolean } | null {
    const api = (window as unknown as { RaggieSoftUiShell?: { loadPrefs?: () => { ribbonExpanded?: boolean } } }).RaggieSoftUiShell;
    return api && typeof api.loadPrefs === 'function' ? api.loadPrefs() : null;
  }

  function refreshModeButtonLabels(family: 'studio' | 'consumer'): void {
    if (family === 'consumer') {
      if (classicLbl) classicLbl.textContent = 'Classic Toolbar';
      if (compactLbl) compactLbl.textContent = 'Compact Bar';
      if (ribbonCompactLbl) ribbonCompactLbl.textContent = 'Category Tabs (Compact)';
      if (ribbonExpandedLbl) ribbonExpandedLbl.textContent = 'Category Tabs (Large)';
    } else {
      if (classicLbl) classicLbl.textContent = 'Workstation Classic';
      if (compactLbl) compactLbl.textContent = 'Fluent Compact';
      if (ribbonCompactLbl) ribbonCompactLbl.textContent = 'Tabbed Ribbon (42px)';
      if (ribbonExpandedLbl) ribbonExpandedLbl.textContent = 'Tabbed Ribbon (76px)';
    }
  }

  function highlightActiveModeButton(mode: string, ribbonExpanded: boolean): void {
    const effectiveKey =
      mode === 'tabbed_ribbon'
        ? ribbonExpanded
          ? 'tabbed_ribbon_expanded'
          : 'tabbed_ribbon_compact'
        : mode;

    document.querySelectorAll<HTMLButtonElement>('[data-shell-mode]').forEach((btn) => {
      const isMatch = btn.dataset.shellMode === effectiveKey;
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      btn.classList.toggle('btn-primary', isMatch);
      btn.classList.toggle('btn-outline', !isMatch);
    });
  }

  function refreshTelemetry(eventMessage?: string): void {
    if (eventMessage && lastEventEl) {
      lastEventEl.textContent = eventMessage;
    }
    const snap = readLivePrefs();
    if (prefsJsonEl && snap) {
      prefsJsonEl.textContent = JSON.stringify(snap, null, 2);
    }
  }

  function applyPreset(presetKey: DemoPresetConfig['key']): void {
    const preset = DEMO_PRESETS[presetKey];
    if (!preset || !shellEl) return;
    activePresetKey = presetKey;

    shellEl.setAttribute('family', preset.family);
    shellEl.setAttribute('app-slug', preset.appSlug);
    shellEl.setAttribute('app-name', preset.appName);
    shellEl.setAttribute('brand-icon', preset.brandIcon);

    shellEl.setConfig?.({
      appSlug: preset.appSlug,
      appName: preset.appName,
      family: preset.family,
      brandIcon: preset.brandIcon,
      defaultMode: 'fluent_compact',
      commands: preset.commands,
      views: preset.views
    });

    if (eyebrowEl) eyebrowEl.textContent = preset.workspaceEyebrow;
    if (headingEl) headingEl.textContent = preset.workspaceHeading;
    if (summaryEl) summaryEl.textContent = preset.workspaceSummary;
    if (codeEl) codeEl.textContent = preset.workspaceCodeOrExcerpt;
    if (statusLeftEl) statusLeftEl.textContent = preset.statusLeft;
    if (statusRightEl) statusRightEl.textContent = preset.statusRight;

    refreshModeButtonLabels(preset.family);

    document.querySelectorAll<HTMLButtonElement>('[data-shell-preset]').forEach((btn) => {
      const active = btn.dataset.shellPreset === presetKey;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.classList.toggle('btn-primary', active);
      btn.classList.toggle('btn-outline', !active);
    });

    const curMode = shellEl.getActiveMode?.() || 'fluent_compact';
    const curPrefs = readLivePrefs();
    highlightActiveModeButton(curMode, Boolean(curPrefs?.ribbonExpanded));
    refreshTelemetry(`Loaded preset: ${preset.appName} (family="${preset.family}")`);
  }

  const initWhenReady = () => {
    applyPreset(activePresetKey);
  };

  if (typeof customElements !== 'undefined' && customElements.get('rs-ui-shell')) {
    initWhenReady();
  } else if (typeof customElements !== 'undefined') {
    customElements.whenDefined('rs-ui-shell').then(initWhenReady);
  }

  document.querySelectorAll<HTMLButtonElement>('[data-shell-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.shellPreset as DemoPresetConfig['key'];
      if (key && DEMO_PRESETS[key]) {
        applyPreset(key);
      }
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-shell-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const modeKey = btn.dataset.shellMode || 'fluent_compact';
      if (modeKey === 'tabbed_ribbon_compact') {
        shellEl.setMode?.('tabbed_ribbon', { ribbonExpanded: false });
        highlightActiveModeButton('tabbed_ribbon', false);
      } else if (modeKey === 'tabbed_ribbon_expanded') {
        shellEl.setMode?.('tabbed_ribbon', { ribbonExpanded: true });
        highlightActiveModeButton('tabbed_ribbon', true);
      } else {
        shellEl.setMode?.(modeKey, {});
        highlightActiveModeButton(modeKey, false);
      }
      refreshTelemetry(`Switched mode -> ${modeKey}`);
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-shell-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const act = btn.dataset.shellAction;
      if (act === 'quick-jump') {
        shellEl.openQuickJumpModal?.();
        refreshTelemetry('Opened Quick Jump command palette');
      } else if (act === 'chooser') {
        shellEl.openChooserModal?.();
        refreshTelemetry('Opened UI Mode Chooser dialog');
      } else if (act === 'focus') {
        focusActive = !focusActive;
        shellEl.setFocusMode?.(focusActive);
        btn.setAttribute('aria-pressed', focusActive ? 'true' : 'false');
        btn.classList.toggle('btn-primary', focusActive);
        btn.classList.toggle('btn-outline', !focusActive);
        refreshTelemetry(focusActive ? 'Entered Focus Mode (chrome collapsed to floating pill)' : 'Exited Focus Mode');
      }
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-shell-palette]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const palette = btn.dataset.shellPalette || 'dark';
      demoWindow.setAttribute('data-demo-palette', palette);
      shellEl.setAttribute('data-rs-shell-theme', palette === 'light' || palette === 'sepia' ? 'light' : 'dark');
      demoWindow.classList.toggle('theme-sepia', palette === 'sepia');
      demoWindow.classList.toggle('theme-dark-sepia', palette === 'dark-sepia');
      document.querySelectorAll<HTMLButtonElement>('[data-shell-palette]').forEach((b) => {
        const active = b === btn;
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
        b.classList.toggle('btn-primary', active);
        b.classList.toggle('btn-outline', !active);
      });
      refreshTelemetry(`Switched preview palette -> ${palette}`);
    });
  });

  shellEl.addEventListener('rs-shell-command', (ev: Event) => {
    const detail = (ev as CustomEvent<{ id?: string; label?: string }>).detail;
    refreshTelemetry(`Executed command: ${detail?.label || detail?.id} (${detail?.id})`);
  });

  shellEl.addEventListener('rs-shell-mode-change', (ev: Event) => {
    const detail = (ev as CustomEvent<{ mode?: string; ribbonExpanded?: boolean }>).detail;
    highlightActiveModeButton(detail?.mode || 'fluent_compact', Boolean(detail?.ribbonExpanded));
    refreshTelemetry(
      `Mode updated via shell: ${detail?.mode} (ribbonExpanded=${Boolean(detail?.ribbonExpanded)})`
    );
  });
}
