// ===== Tailwind CDN config =====
tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        ctt: {
                            bg: '#141722',
                            panel: '#1b1f2e',
                            card: '#161926',
                            border: '#2a3045',
                            accent: '#00d0ff',
                            accentHover: '#33d9ff',
                            text: '#d1d7e6',
                            muted: '#7a859e',
                            buttonBg: '#212638',
                            buttonHover: '#2c334a'
                        }
                    },
                    fontFamily: {
                        sans: ['Inter', 'Segoe UI', 'sans-serif'],
                        mono: ['Fira Code', 'monospace']
                    }
                }
            }
        }

// ===== Application logic =====
// Storage Key
const STORAGE_KEY = 'myutils_state_v1';

// 1. Essential Tweaks (All checked by default)
const ESSENTIAL_TWEAKS = [
    { id: "activity_history", label: "Activity History - Disable", checked: true },
    { id: "bitlocker", label: "BitLocker - Disable", checked: true },
    { id: "consumer_features", label: "ConsumerFeatures - Disable", checked: true },
    { id: "delivery_opt", label: "Delivery Optimization - Disable", checked: true },
    { id: "disk_cleanup", label: "Disk Cleanup - Run", checked: true },
    { id: "end_task_right_click", label: "End Task With Right Click - Enable", checked: true },
    { id: "automatic_folder_discovery", label: "File Explorer Automatic Folder Discovery - Disable", checked: true },
    { id: "hibernation", label: "Hibernation - Disable", checked: true },
    { id: "location_tracking", label: "Location Tracking - Disable", checked: true },
    { id: "store_rec_search", label: "Microsoft Store Recommended Search Results - Disable", checked: true },
    { id: "prevent_device_companion", label: "Prevent Device Companion Apps", checked: true },
    { id: "restore_point", label: "Restore Point - Create", checked: true },
    { id: "services_manual", label: "Services - Set to Manual", checked: true },
    { id: "start_prev_layout", label: "Start Menu Previous Layout - Enable", checked: true, note: "Only works on Win11 21H2 or via ExplorerPatcher on 22H2+" },
    { id: "telemetry", label: "Telemetry - Disable", checked: true },
    { id: "temp_files", label: "Temporary Files - Remove", checked: true },
    { id: "widgets", label: "Widgets - Remove", checked: true },
    { id: "wpbt", label: "Windows Platform Binary Table (WPBT) - Disable", checked: true }
];

// 2. Advanced Tweaks - CAUTION
const ADVANCED_TWEAKS = [
    { id: "adobe_block", label: "Adobe URL Block List - Enable", checked: true },
    { id: "bg_apps", label: "Background Apps - Disable", checked: true },
    { id: "brave_debloat", label: "Brave Browser - Debloat", checked: true },
    { id: "date_time_utc", label: "Date & Time - Set Time to UTC", checked: true },
    { id: "reserved_storage", label: "Disable Reserved Storage", checked: true },
    { id: "explorer_gallery", label: "File Explorer Home and Gallery - Disable", checked: true },
    { id: "ipv6_disable", label: "IPv6 - Disable", checked: false },
    { id: "ipv4_preferred", label: "IPv6 - Set IPv4 as Preferred", checked: true },
    { id: "logitech_download", label: "Logitech Download Assistant Auto-Install - Disable", checked: true },
    { id: "edge_debloat", label: "Microsoft Edge - Debloat", checked: false, note: "Use only if keeping Edge; redundant when Edge - Remove is enabled" },
    { id: "edge_remove", label: "Microsoft Edge - Remove", checked: true },
    { id: "onedrive_remove", label: "Microsoft OneDrive - Remove", checked: true },
    { id: "razer_download", label: "Razer Software Auto-Install - Disable", checked: true },
    { id: "rdp_warnings", label: "RDP Unsigned File Warnings - Disable", checked: true },
    { id: "right_click_prev_layout", label: "Right-Click Menu Previous Layout - Enable", checked: false },
    { id: "storage_sense", label: "Storage Sense - Disable", checked: true },
    { id: "svchost_splitting", label: "svchost.exe Splitting - Disable", checked: true },
    { id: "system_tray_notifications", label: "System Tray Notifications & Calendar - Disable", checked: true },
    { id: "teredo_disable", label: "Teredo - Disable", checked: true },
    { id: "visual_effects", label: "Visual Effects - Set to Best Performance", checked: true },
    { id: "win_ai", label: "Windows AI - Disable And Remove", checked: true },
    { id: "win_indexing", label: "Windows Search Indexing - Disable", checked: true }
];

// 3. Customize Preferences Toggles
const CUSTOMIZE_PREFERENCES_DEFAULT = [
    { id: "bsod_verbose", label: "BSoD Verbose Mode", state: true },
    { id: "dark_theme", label: "Dark Theme for Windows", state: true },
    { id: "long_paths", label: "Enable Long Paths", state: false },
    { id: "file_extensions", label: "File Explorer File Extensions", state: true },
    { id: "hidden_files", label: "File Explorer Hidden Files", state: false },
    { id: "game_mode", label: "Game Mode", state: true },
    { id: "lock_screen", label: "Lock Screen - Disable", state: true },
    { id: "acrylic_blur", label: "Logon Screen Acrylic Blur", state: true },
    { id: "logon_verbose", label: "Logon Verbose Mode", state: true },
    { id: "outlook_new", label: "Microsoft Outlook New Version", state: false },
    { id: "mouse_accel", label: "Mouse Acceleration", state: false },
    { id: "num_lock", label: "Num Lock on Startup", state: false },
    { id: "s0_sleep", label: "S0 Sleep Network Connectivity", state: false },
    { id: "s3_sleep", label: "S3 Sleep", state: true },
    { id: "scrollbars", label: "Scrollbars Always Visible", state: false },
    { id: "settings_home", label: "Settings Home Page", state: false },
    { id: "start_bing", label: "Start Menu Bing Search", state: false },
    { id: "start_recs", label: "Start Menu Recommendations", state: false },
    { id: "sticky_keys", label: "Sticky Keys", state: false },
    { id: "battery_pct", label: "System Tray Battery Percentage", state: false },
    { id: "taskbar_centered", label: "Taskbar Centered Icons", state: true },
    { id: "taskbar_search", label: "Taskbar Search Icon", state: false },
    { id: "taskbar_view", label: "Taskbar Task View Icon", state: false },
    { id: "window_snapping", label: "Window Snapping", state: false }
];

// 4. Applications Catalog (10 Setup Apps with real Winget IDs)
const APPS_LIST = [
    { id: "brave", name: "Brave Browser", category: "Browsers", icon: "fa-brands fa-brave", desc: "Privacy focused browser", wingetId: "Brave.Brave", source: "winget" },
    { id: "whatsapp", name: "WhatsApp Desktop", category: "Communications", icon: "fa-brands fa-whatsapp", desc: "Messaging app (Microsoft Store)", wingetId: "9NKSQGP7F2NH", source: "msstore" },
    { id: "nodejs", name: "Node.js (LTS)", category: "Development", icon: "fa-brands fa-node-js", desc: "JavaScript runtime environment", wingetId: "OpenJS.NodeJS.LTS", source: "winget" },
    { id: "python", name: "Python 3", category: "Development", icon: "fa-brands fa-python", desc: "Programming language (3.12)", wingetId: "Python.Python.3.12", source: "winget" },
    { id: "vscode", name: "Visual Studio Code", category: "Development", icon: "fa-solid fa-code", desc: "Source code editor", wingetId: "Microsoft.VisualStudioCode", source: "winget" },
    { id: "onlyoffice", name: "ONLYOFFICE", category: "Document", icon: "fa-solid fa-file-word", desc: "Open-source office suite", wingetId: "ONLYOFFICE.DesktopEditors", source: "winget" },
    { id: "vlc", name: "VLC Media Player", category: "Multimedia Tools", icon: "fa-solid fa-play-circle", desc: "Universal media player", wingetId: "VideoLAN.VLC", source: "winget" },
    { id: "7zip", name: "7-Zip", category: "Utilities", icon: "fa-solid fa-file-zipper", desc: "File archiver utility", wingetId: "7zip.7zip", source: "winget" },
    { id: "revo", name: "Revo Uninstaller", category: "Utilities", icon: "fa-solid fa-trash-can", desc: "Software uninstaller tool", wingetId: "RevoUninstaller.RevoUninstaller", source: "winget" },
    { id: "translucenttb", name: "TranslucentTB", category: "Utilities", icon: "fa-solid fa-sliders", desc: "Taskbar customizer (Microsoft Store)", wingetId: "9PF4KZ2VN4W9", source: "msstore" }
];

// 5. Config Workstation Settings, Run Commands & Safety Checks
const CONFIG_SECTIONS = [
    {
        id: "perf_boost",
        title: "Performance Boosting & Power Tuning",
        icon: "fa-solid fa-gauge-high",
        badge: "High Impact",
        items: [
            {
                id: "cfg_visual_effects",
                title: "Visual Effects (Best Performance + Smooth Fonts & Thumbnails)",
                desc: "Opens Performance Options. Select 'Adjust for best performance', then re-check 'Smooth edges of screen fonts' & 'Show thumbnails instead of icons'.",
                type: "Run (Win + R)",
                cmd: "SystemPropertiesPerformance.exe"
            },
            {
                id: "cfg_acc_visual",
                title: "Accessibility Visual Effects (Animation & Transparency OFF)",
                desc: "Direct shortcut to turn OFF Animation effects and Transparency effects for instant UI response.",
                type: "Run / URI",
                cmd: "ms-settings:accessibility-visualeffects"
            },
            {
                id: "cfg_high_perf_plan",
                title: "Activate High Performance Power Plan (GUID)",
                desc: "Activates Windows High Performance power scheme directly via powercfg (run 'powercfg /list' first; Modern Standby laptops may hide this scheme).",
                type: "CMD / Terminal",
                cmd: "powercfg /setactive 8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c"
            },
            {
                id: "cfg_power_settings",
                title: "Power & Battery Settings (Plugged-In Best Performance)",
                desc: "Opens Windows Power & Battery settings to set plugged-in power mode to Best Performance and Balanced on battery.",
                type: "Run / URI",
                cmd: "ms-settings:powersleep"
            },
            {
                id: "cfg_powercfg_cpl",
                title: "Classic Power Options & Processor Power Management",
                desc: "Opens classic Power Plan control panel to adjust min/max processor state and PCI Express Link State.",
                type: "Run (Win + R)",
                cmd: "powercfg.cpl"
            },
            {
                id: "cfg_game_mode",
                title: "Windows Game Mode",
                desc: "Opens Windows Gaming / Game Mode settings to prioritize game frame pacing and suspend background update tasks.",
                type: "Run / URI",
                cmd: "ms-settings:gaming-gamemode"
            },
            {
                id: "cfg_gpu_hags",
                title: "Graphics Hardware Acceleration (HAGS) & GPU Preference",
                desc: "Opens Graphics Settings to toggle Hardware-Accelerated GPU Scheduling and per-app High Performance GPU.",
                type: "Run / URI",
                cmd: "ms-settings:display-advancedgraphics"
            },
            {
                id: "cfg_startup_apps",
                title: "Startup Apps",
                desc: "Opens Windows Startup Apps settings to disable auto-launching background apps at sign-in.",
                type: "Run / URI",
                cmd: "ms-settings:startupapps"
            },
            {
                id: "cfg_task_manager",
                title: "Task Manager",
                desc: "Inspect running processes, startup impact, CPU/RAM performance, and GPU usage.",
                type: "Run (Win + R)",
                cmd: "taskmgr.exe"
            }
        ]
    },
    {
        id: "personalization_ui",
        title: "Appearance, Lock Screen & Visual Customization",
        icon: "fa-solid fa-desktop",
        badge: "UI & Lock Screen",
        items: [
            {
                id: "cfg_lockscreen_uri",
                title: "Personalization – Lock Screen",
                desc: "Opens Lock Screen settings to set pure black image, Lock screen status to None, and disable fun facts/tips.",
                type: "Run / URI",
                cmd: "ms-settings:lockscreen"
            },
            {
                id: "cfg_lockscreen_disable_reg",
                title: "Disable Lock Screen Policy (NoLockScreen = 1)",
                desc: "Creates the Personalization policy key if missing and sets NoLockScreen = 1 so Windows boots straight to sign-in.",
                type: "PowerShell (Admin)",
                cmd: 'New-Item -Path "HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\Personalization" -Force | Out-Null; New-ItemProperty -Path "HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\Personalization" -Name NoLockScreen -PropertyType DWORD -Value 1 -Force'
            },
            {
                id: "cfg_lockscreen_restore_reg",
                title: "Restore Normal Lock Screen (Remove NoLockScreen Policy)",
                desc: "Removes the NoLockScreen registry policy value to restore standard Windows lock screen behavior.",
                type: "PowerShell (Admin)",
                cmd: 'Remove-ItemProperty -Path "HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\Personalization" -Name NoLockScreen -ErrorAction SilentlyContinue'
            },
            {
                id: "cfg_desktop_bg",
                title: "Personalization – Desktop Background",
                desc: "Opens Background settings to set Picture mode with Fill fit (e.g., AMOLED pure black wallpaper).",
                type: "Run / URI",
                cmd: "ms-settings:personalization-background"
            },
            {
                id: "cfg_colors_uri",
                title: "Personalization – Colors, Dark Mode & Transparency",
                desc: "Opens Windows Colors settings to toggle Dark Mode, accent colors, and Transparency effects.",
                type: "Run / URI",
                cmd: "ms-settings:personalization-colors"
            },
            {
                id: "cfg_classic_desk",
                title: "Desktop Icon Settings (Classic Dialog)",
                desc: "Opens classic Desktop Icon Settings directly to show/hide This PC, Recycle Bin, User's Files, and Control Panel.",
                type: "Run (Win + R)",
                cmd: "rundll32.exe shell32.dll,Control_RunDLL desk.cpl,,0"
            },
            {
                id: "cfg_taskbar_settings",
                title: "Taskbar Personalization",
                desc: "Control taskbar alignment, search, widgets, and system tray icons.",
                type: "Run / URI",
                cmd: "ms-settings:taskbar"
            },
            {
                id: "cfg_end_task",
                title: "Taskbar End Task (For Developers)",
                desc: "Opens Settings -> System -> For developers to enable right-click 'End Task' on taskbar icons (supported Win11 builds).",
                type: "Run / URI",
                cmd: "ms-settings:developers"
            },
            {
                id: "cfg_display",
                title: "Display Resolution, Scaling & Refresh Rate",
                desc: "Adjust display resolution, DPI scaling, refresh rate (Hz), and Night Light.",
                type: "Run / URI",
                cmd: "ms-settings:display"
            },
            {
                id: "cfg_fonts",
                title: "Fonts Manager",
                desc: "View and manage installed system fonts.",
                type: "Run / URI",
                cmd: "ms-settings:fonts"
            },
            {
                id: "cfg_screensaver",
                title: "Screen Saver Settings",
                desc: "Configure classic screen saver and resume/sign-in behavior.",
                type: "Run (Win + R)",
                cmd: "control.exe desk.cpl,,@screensaver"
            }
        ]
    },
    {
        id: "storage_cleanup",
        title: "Storage Cleanup & Temporary Files Purge",
        icon: "fa-solid fa-broom",
        badge: "Cleanup",
        items: [
            {
                id: "cfg_cleanmgr",
                title: "Disk Cleanup Utility (Cleanmgr)",
                desc: "Launches Windows Disk Cleanup to remove update cache, delivery optimization files, and thumbnails.",
                type: "Run (Win + R)",
                cmd: "cleanmgr"
            },
            {
                id: "cfg_ps_temp_purge",
                title: "Purge User Temp, Windows Temp & Recycle Bin",
                desc: "Clears %TEMP%, C:\\Windows\\Temp, and empties the Recycle Bin silently in one PowerShell command.",
                type: "PowerShell (Admin)",
                cmd: 'Remove-Item "$env:TEMP\\*" -Recurse -Force -ErrorAction SilentlyContinue; Remove-Item "C:\\Windows\\Temp\\*" -Recurse -Force -ErrorAction SilentlyContinue; Clear-RecycleBin -Force -ErrorAction SilentlyContinue'
            },
            {
                id: "cfg_user_temp_dir",
                title: "Open User %temp% Folder",
                desc: "Opens your user temporary folder in File Explorer (type 'temp' in Win+R for C:\\Windows\\Temp).",
                type: "Run (Win + R)",
                cmd: "%temp%"
            },
            {
                id: "cfg_wsreset",
                title: "Reset Microsoft Store Cache (wsreset.exe)",
                desc: "Clears and resets the Microsoft Store cache without changing account settings or installed apps.",
                type: "Run / CMD",
                cmd: "wsreset.exe"
            },
            {
                id: "cfg_dism_cleanup",
                title: "Clean Windows Component Store (WinSxS Cleanup)",
                desc: "Removes superseded Windows update backup components to reclaim SSD space.",
                type: "Terminal (Admin)",
                cmd: "DISM /Online /Cleanup-Image /StartComponentCleanup"
            },
            {
                id: "cfg_storagesense_uri",
                title: "Storage & Storage Sense Settings",
                desc: "Opens Windows Storage settings to inspect disk usage breakdown and Storage Sense rules.",
                type: "Run / URI",
                cmd: "ms-settings:storagesense"
            }
        ]
    },
    {
        id: "system_admin_tools",
        title: "System Administration, Services & Diagnostic Tools",
        icon: "fa-solid fa-toolbox",
        badge: "Win + R Tools",
        items: [
            {
                id: "cfg_sysdm_props",
                title: "System Properties (sysdm.cpl)",
                desc: "Opens System Properties for computer name, hardware, remote, and advanced tabs.",
                type: "Run (Win + R)",
                cmd: "sysdm.cpl"
            },
            {
                id: "cfg_advanced_system",
                title: "Advanced System Properties",
                desc: "Direct access to performance options, user profiles, startup/recovery, and environment variables.",
                type: "Run (Win + R)",
                cmd: "SystemPropertiesAdvanced.exe"
            },
            {
                id: "cfg_system_protection",
                title: "System Protection (Restore Points Settings)",
                desc: "Opens the System Protection tab to enable or configure restore point storage on C:.",
                type: "Run (Win + R)",
                cmd: "SystemPropertiesProtection.exe"
            },
            {
                id: "cfg_services_msc",
                title: "Windows Services Manager (services.msc)",
                desc: "Inspect and tune background services safely while keeping Defender, Bluetooth, Audio, and WLAN working.",
                type: "Run (Win + R)",
                cmd: "services.msc"
            },
            {
                id: "cfg_gpedit_regedit",
                title: "Local Group Policy Editor (gpedit.msc)",
                desc: "Opens Group Policy Editor on Pro/Enterprise editions (use 'regedit' for Registry Editor).",
                type: "Run (Win + R)",
                cmd: "gpedit.msc"
            },
            {
                id: "cfg_devmgmt",
                title: "Device Manager (devmgmt.msc)",
                desc: "Inspect hardware and verify drivers after clean install.",
                type: "Run (Win + R)",
                cmd: "devmgmt.msc"
            },
            {
                id: "cfg_msinfo",
                title: "System Information (msinfo32.exe)",
                desc: "View hardware, BIOS, Secure Boot, and OS build summary.",
                type: "Run (Win + R)",
                cmd: "msinfo32.exe"
            },
            {
                id: "cfg_netplwiz",
                title: "User Accounts & Auto-Login (netplwiz)",
                desc: "Opens classic User Accounts panel to manage local accounts and sign-in behavior.",
                type: "Run (Win + R)",
                cmd: "netplwiz"
            },
            {
                id: "cfg_resmon",
                title: "Resource Monitor (resmon)",
                desc: "Real-time CPU, RAM, Disk, and Network I/O monitor.",
                type: "Run (Win + R)",
                cmd: "resmon"
            },
            {
                id: "cfg_disk_management",
                title: "Disk Management (diskmgmt.msc)",
                desc: "Manage partitions and drive letters. Back up data before modifying partitions.",
                type: "Run (Win + R)",
                cmd: "diskmgmt.msc"
            },
            {
                id: "cfg_appwiz",
                title: "Classic Programs & Features (appwiz.cpl)",
                desc: "Classic Add/Remove Programs list for Win32 desktop software.",
                type: "Run (Win + R)",
                cmd: "appwiz.cpl"
            },
            {
                id: "cfg_folder_options",
                title: "File Explorer Folder Options",
                desc: "Change start location, privacy history, hidden files, and file extensions.",
                type: "Run (Win + R)",
                cmd: "control.exe folders"
            },
            {
                id: "cfg_msconfig",
                title: "System Configuration & Boot Options (msconfig)",
                desc: "Adjust boot timeout, No GUI Boot, and diagnostic startup modes.",
                type: "Run (Win + R)",
                cmd: "msconfig"
            },
            {
                id: "cfg_optional_features",
                title: "Windows Optional Features",
                desc: "Enable or review legacy/optional Windows components.",
                type: "Run (Win + R)",
                cmd: "optionalfeatures.exe"
            },
            {
                id: "cfg_reliability",
                title: "Reliability Monitor",
                desc: "Review crash history, driver errors, and system reliability timeline.",
                type: "Run (Win + R)",
                cmd: "perfmon /rel"
            },
            {
                id: "cfg_event_viewer",
                title: "Event Viewer (eventvwr.msc)",
                desc: "Inspect Windows system and application logs for troubleshooting.",
                type: "Run (Win + R)",
                cmd: "eventvwr.msc"
            },
            {
                id: "cfg_uac",
                title: "User Account Control Settings",
                desc: "Review UAC notification level. Keep UAC enabled for protection.",
                type: "Run (Win + R)",
                cmd: "UserAccountControlSettings.exe"
            }
        ]
    },
    {
        id: "input_network_apps",
        title: "Mouse, Touchpad, Network, Security & Setup Shortcuts",
        icon: "fa-solid fa-network-wired",
        badge: "Connectivity & Setup",
        items: [
            {
                id: "cfg_custom_cursor",
                title: "Mouse & Custom Pointer Properties (main.cpl)",
                desc: "Opens Mouse Properties -> Pointers tab to load and save your custom cursor scheme.",
                type: "Run (Win + R)",
                cmd: "main.cpl ,1"
            },
            {
                id: "cfg_touchpad",
                title: "Precision Touchpad Taps & Gestures",
                desc: "Configure single/two-finger taps, cursor speed, and 3-finger / 4-finger swipe gestures.",
                type: "Run / URI",
                cmd: "ms-settings:devices-touchpad"
            },
            {
                id: "cfg_network_uris",
                title: "Network & Internet Settings",
                desc: "Main Network & Internet settings hub (use with care if performing a Network Reset).",
                type: "Run / URI",
                cmd: "ms-settings:network"
            },
            {
                id: "cfg_wifi",
                title: "Wi-Fi Settings",
                desc: "Manage Wi-Fi networks, MAC randomization, and adapter properties.",
                type: "Run / URI",
                cmd: "ms-settings:network-wifi"
            },
            {
                id: "cfg_mobile_hotspot",
                title: "Mobile Hotspot",
                desc: "Share your laptop's internet connection with other devices.",
                type: "Run / URI",
                cmd: "ms-settings:network-mobilehotspot"
            },
            {
                id: "cfg_bluetooth",
                title: "Bluetooth & Devices",
                desc: "Manage Bluetooth pairing and connected devices.",
                type: "Run / URI",
                cmd: "ms-settings:bluetooth"
            },
            {
                id: "cfg_ncpa_flush",
                title: "Network Connections (ncpa.cpl)",
                desc: "Opens classic Network Adapters panel to inspect DNS or disable unused virtual adapters.",
                type: "Run (Win + R)",
                cmd: "ncpa.cpl"
            },
            {
                id: "cfg_defender_uri",
                title: "Windows Security / Defender",
                desc: "Launches Windows Security directly to review antivirus, firewall, and core isolation.",
                type: "Run / URI",
                cmd: "windowsdefender:"
            },
            {
                id: "cfg_privacy",
                title: "Privacy & Security Settings",
                desc: "Review Windows telemetry, app permissions, and privacy controls.",
                type: "Run / URI",
                cmd: "ms-settings:privacy"
            },
            {
                id: "cfg_privacy_location",
                title: "Location Privacy",
                desc: "Review or disable location access.",
                type: "Run / URI",
                cmd: "ms-settings:privacy-location"
            },
            {
                id: "cfg_default_apps",
                title: "Default Apps",
                desc: "Set default browser, media player, and file type associations.",
                type: "Run / URI",
                cmd: "ms-settings:defaultapps"
            },
            {
                id: "cfg_uninstall",
                title: "Installed Apps",
                desc: "Review installed Store & desktop apps and remove unwanted software.",
                type: "Run / URI",
                cmd: "ms-settings:appsfeatures"
            },
            {
                id: "cfg_brave_debloat_cmd",
                title: "Brave Browser Debloat Registry Policy (One-Line Admin)",
                desc: "Disables Brave Rewards, Crypto Wallet, Built-in VPN, and Leo AI via Group Policy registry keys.",
                type: "PowerShell (Admin)",
                cmd: "New-Item -Path 'HKLM:\\SOFTWARE\\Policies\\BraveSoftware\\Brave' -Force | Out-Null; Set-ItemProperty -Path 'HKLM:\\SOFTWARE\\Policies\\BraveSoftware\\Brave' -Name 'BraveRewardsDisabled' -Value 1 -Type DWord; Set-ItemProperty -Path 'HKLM:\\SOFTWARE\\Policies\\BraveSoftware\\Brave' -Name 'BraveWalletDisabled' -Value 1 -Type DWord; Set-ItemProperty -Path 'HKLM:\\SOFTWARE\\Policies\\BraveSoftware\\Brave' -Name 'BraveVPNDisabled' -Value 1 -Type DWord; Set-ItemProperty -Path 'HKLM:\\SOFTWARE\\Policies\\BraveSoftware\\Brave' -Name 'BraveAIChatEnabled' -Value 0 -Type DWord"
            },
            {
                id: "cfg_oobe_bypass_reboot",
                title: "OOBE Offline Local Account Bypass",
                desc: "Run in Shift+F10 CMD during Windows Setup (on newer Win11 24H2+ builds where bypassnro is removed, use: start ms-cxh:localonly).",
                type: "OOBE / CMD",
                cmd: "OOBE\\BYPASSNRO"
            }
        ]
    },
    {
        id: "daily_settings",
        title: "Daily Settings, Region & Accessibility",
        icon: "fa-solid fa-sliders",
        badge: "Everyday Controls",
        items: [
            { id: "cfg_notifications", title: "Notifications", desc: "Reduce unwanted app notifications while retaining security alerts.", type: "Run / URI", cmd: "ms-settings:notifications" },
            { id: "cfg_focus", title: "Focus & Do Not Disturb", desc: "Set quiet periods and reduce notification distractions.", type: "Run / URI", cmd: "ms-settings:quiethours" },
            { id: "cfg_start_recs", title: "Start Menu Recommendations", desc: "Toggle Start recommendations and recently added/opened items.", type: "Run / URI", cmd: "ms-settings:personalization-start" },
            { id: "cfg_clipboard", title: "Clipboard & Clipboard History", desc: "Configure clipboard history and cloud sync.", type: "Run / URI", cmd: "ms-settings:clipboard" },
            { id: "cfg_multitasking", title: "Snap & Multitasking", desc: "Configure Snap layouts, virtual desktops, and Alt+Tab behavior.", type: "Run / URI", cmd: "ms-settings:multitasking" },
            { id: "cfg_sound", title: "Sound & Audio Devices", desc: "Select output/input devices, volume mixer, and audio enhancements.", type: "Run / URI", cmd: "ms-settings:sound" },
            { id: "cfg_accessibility", title: "Accessibility Hub", desc: "Review text size, visual effects, keyboard, pointer, and hearing options.", type: "Run / URI", cmd: "ms-settings:accessibility" },
            { id: "cfg_sticky_keys", title: "Keyboard Accessibility & Sticky Keys", desc: "Turn off Sticky Keys and shortcut key triggers.", type: "Run / URI", cmd: "ms-settings:accessibility-keyboard" },
            { id: "cfg_region", title: "Language & Region", desc: "Review display language, region, keyboard layouts, and language packs.", type: "Run / URI", cmd: "ms-settings:regionlanguage" },
            { id: "cfg_time", title: "Date & Time", desc: "Set time zone and automatic NTP time synchronization.", type: "Run / URI", cmd: "ms-settings:dateandtime" },
            { id: "cfg_update_policy", title: "Windows Update Settings", desc: "Review update status (avoid clicking Check for Updates on Tiny11 lockdown).", type: "Run / URI", cmd: "ms-settings:windowsupdate" }
        ]
    },
    {
        id: "config_safety_recovery",
        title: "Config Safety, Verification & Rollback",
        icon: "fa-solid fa-shield-halved",
        badge: "Verify / Recover",
        items: [
            {
                id: "cfg_backup_policy_keys",
                title: "Backup Windows Update, Store & Edge Policies",
                desc: "Exports existing policy registry keys to Desktop\\PolicyBackup. Missing keys are safely skipped.",
                type: "PowerShell (Admin)",
                cmd: '$backup = Join-Path $env:USERPROFILE "Desktop\\PolicyBackup"; New-Item -ItemType Directory -Path $backup -Force | Out-Null; $keys = @("HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\WindowsUpdate","HKLM\\SOFTWARE\\Policies\\Microsoft\\WindowsStore","HKLM\\SOFTWARE\\Policies\\Microsoft\\EdgeUpdate"); foreach ($key in $keys) { if (Test-Path "Registry::$key") { $name = ($key -split "\\\\")[-1]; reg.exe export $key (Join-Path $backup ($name + ".reg")) /y } else { Write-Output ("Not present: " + $key) } }'
            },
            {
                id: "cfg_verify_update_policies",
                title: "Verify Windows Update & AU Policy Values",
                desc: "Read-only inspection of both WindowsUpdate and WindowsUpdate\\AU policy keys.",
                type: "PowerShell",
                cmd: '$wu = "HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\WindowsUpdate"; $au = "$wu\\AU"; if (Test-Path $wu) { Get-ItemProperty $wu | Select-Object ExcludeWUDriversInQualityUpdate,TargetReleaseVersion,TargetReleaseVersionInfo } else { "WindowsUpdate - Not configured" }; if (Test-Path $au) { Get-ItemProperty $au | Select-Object NoAutoUpdate,AUOptions,NoAutoRebootWithLoggedOnUsers } else { "WindowsUpdate\\AU - Not configured" }'
            },
            {
                id: "cfg_verify_store_edge",
                title: "Verify Store & Edge Update Policies",
                desc: "Checks both keys safely and reports Not configured when absent.",
                type: "PowerShell",
                cmd: '$paths = @("HKLM:\\SOFTWARE\\Policies\\Microsoft\\WindowsStore","HKLM:\\SOFTWARE\\Policies\\Microsoft\\EdgeUpdate"); foreach ($path in $paths) { if (Test-Path $path) { Get-ItemProperty $path } else { "$path - Not configured" } }'
            },
            {
                id: "cfg_verify_defender",
                title: "Verify Defender Protection Status",
                desc: "Read-only status check. Confirm AntivirusEnabled and RealTimeProtectionEnabled are True.",
                type: "PowerShell",
                cmd: "Get-MpComputerStatus | Select-Object AntivirusEnabled,RealTimeProtectionEnabled,AntivirusSignatureVersion,AntivirusSignatureLastUpdated"
            },
            {
                id: "cfg_defender_update",
                title: "Update Defender Signatures",
                desc: "Fetch the latest Defender security intelligence definitions.",
                type: "PowerShell (Admin)",
                cmd: "Update-MpSignature"
            },
            {
                id: "cfg_restore_store_edge_policies",
                title: "Rollback Store & Edge Policy Keys (Caution)",
                desc: "Removes Store and EdgeUpdate policy keys entirely. Export/backup first if needed.",
                type: "PowerShell (Admin) — Caution",
                cmd: 'Remove-Item -Path "HKLM:\\SOFTWARE\\Policies\\Microsoft\\WindowsStore" -Recurse -Force -ErrorAction SilentlyContinue; Remove-Item -Path "HKLM:\\SOFTWARE\\Policies\\Microsoft\\EdgeUpdate" -Recurse -Force -ErrorAction SilentlyContinue'
            },
            {
                id: "cfg_restore_point",
                title: "Create Restore Point (If System Protection Is Enabled)",
                desc: "Creates a restore point before tweaking. Enable System Protection in SystemPropertiesProtection.exe first if disabled.",
                type: "PowerShell (Admin)",
                cmd: 'Checkpoint-Computer -Description "Before MyUtils tweaks" -RestorePointType MODIFY_SETTINGS'
            }
        ]
    },
    {
        id: "telemetry_vm_gamedvr",
        title: "Telemetry Tasks, Virtualization & GameDVR Tweaks",
        icon: "fa-solid fa-microchip",
        badge: "Custom Hardening",
        items: [
            {
                id: "cfg_custom_telemetry_tasks",
                title: "Disable Telemetry, CEIP & Feedback Scheduled Tasks",
                desc: "Disables Microsoft Compatibility Appraiser, ProgramDataUpdater, StartupAppTask, Autochk Proxy, CEIP (Consolidator/UsbCeip), DiskDiagnostic & Feedback Hub tasks.",
                type: "PowerShell (Admin)",
                cmd: '$tasks = @("\Microsoft\Windows\Application Experience\Microsoft Compatibility Appraiser","\Microsoft\Windows\Application Experience\ProgramDataUpdater","\Microsoft\Windows\Application Experience\StartupAppTask","\Microsoft\Windows\Autochk\Proxy","\Microsoft\Windows\Customer Experience Improvement Program\Consolidator","\Microsoft\Windows\Customer Experience Improvement Program\UsbCeip","\Microsoft\Windows\DiskDiagnostic\Microsoft-Windows-DiskDiagnosticDataCollector","\Microsoft\Windows\Feedback\Siuf\DmClient","\Microsoft\Windows\Feedback\Siuf\DmClientOnScenarioDownload"); foreach ($t in $tasks) { try { Disable-ScheduledTask -TaskName ($t.Split("\")[-1]) -TaskPath ($t.Substring(0,$t.LastIndexOf("\")+1)) -ErrorAction Stop | Out-Null; Write-Host "Disabled: $t" } catch { Write-Host "Skipped: $t" } }'
            },
            {
                id: "cfg_custom_disable_hyperv_vm",
                title: "Disable Hyper-V, Virtual Machine Platform, Sandbox & WSL",
                desc: "Disables Microsoft-Hyper-V-All, VirtualMachinePlatform, HypervisorPlatform, Containers-DisposableClientVM, and WSL without immediate reboot.",
                type: "PowerShell (Admin)",
                cmd: '$feats = @("Microsoft-Hyper-V-All","VirtualMachinePlatform","HypervisorPlatform","Containers-DisposableClientVM","Microsoft-Windows-Subsystem-Linux"); foreach ($f in $feats) { Disable-WindowsOptionalFeature -Online -FeatureName $f -NoRestart -ErrorAction SilentlyContinue }'
            },
            {
                id: "cfg_custom_disable_gamedvr",
                title: "Disable Xbox Game DVR & Background Capture",
                desc: "Sets GameDVR_Enabled, AppCaptureEnabled, and HistoricalCaptureEnabled to 0 to eliminate background recording overhead.",
                type: "CMD / PowerShell",
                cmd: 'reg add "HKCU\System\GameConfigStore" /v GameDVR_Enabled /t REG_DWORD /d 0 /f & reg add "HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR" /v AppCaptureEnabled /t REG_DWORD /d 0 /f & reg add "HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR" /v HistoricalCaptureEnabled /t REG_DWORD /d 0 /f'
            },
            {
                id: "cfg_custom_telemetry_policy",
                title: "Disable Telemetry & Feedback Notifications Policy",
                desc: "Sets AllowTelemetry = 0 and DoNotShowFeedbackNotifications = 1 under HKLM DataCollection policies.",
                type: "CMD / PowerShell (Admin)",
                cmd: 'reg add "HKLM\SOFTWARE\Policies\Microsoft\Windows\DataCollection" /v AllowTelemetry /t REG_DWORD /d 0 /f & reg add "HKLM\SOFTWARE\Policies\Microsoft\Windows\DataCollection" /v DoNotShowFeedbackNotifications /t REG_DWORD /d 1 /f'
            },
            {
                id: "cfg_custom_all_in_one_bundle",
                title: "Run All-in-One: Telemetry Tasks + VM Features + GameDVR + Policies",
                desc: "Executes all four hardening blocks above in one consolidated PowerShell (Admin) script (reboot once afterward for optional feature changes).",
                type: "PowerShell (Admin)",
                cmd: '$tasks = @("\Microsoft\Windows\Application Experience\Microsoft Compatibility Appraiser","\Microsoft\Windows\Application Experience\ProgramDataUpdater","\Microsoft\Windows\Application Experience\StartupAppTask","\Microsoft\Windows\Autochk\Proxy","\Microsoft\Windows\Customer Experience Improvement Program\Consolidator","\Microsoft\Windows\Customer Experience Improvement Program\UsbCeip","\Microsoft\Windows\DiskDiagnostic\Microsoft-Windows-DiskDiagnosticDataCollector","\Microsoft\Windows\Feedback\Siuf\DmClient","\Microsoft\Windows\Feedback\Siuf\DmClientOnScenarioDownload"); foreach ($t in $tasks) { try { Disable-ScheduledTask -TaskName ($t.Split("\")[-1]) -TaskPath ($t.Substring(0,$t.LastIndexOf("\")+1)) -ErrorAction Stop | Out-Null } catch {} }; foreach ($f in @("Microsoft-Hyper-V-All","VirtualMachinePlatform","HypervisorPlatform","Containers-DisposableClientVM","Microsoft-Windows-Subsystem-Linux")) { Disable-WindowsOptionalFeature -Online -FeatureName $f -NoRestart -ErrorAction SilentlyContinue | Out-Null }; reg add "HKCU\System\GameConfigStore" /v GameDVR_Enabled /t REG_DWORD /d 0 /f | Out-Null; reg add "HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR" /v AppCaptureEnabled /t REG_DWORD /d 0 /f | Out-Null; reg add "HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR" /v HistoricalCaptureEnabled /t REG_DWORD /d 0 /f | Out-Null; reg add "HKLM\SOFTWARE\Policies\Microsoft\Windows\DataCollection" /v AllowTelemetry /t REG_DWORD /d 0 /f | Out-Null; reg add "HKLM\SOFTWARE\Policies\Microsoft\Windows\DataCollection" /v DoNotShowFeedbackNotifications /t REG_DWORD /d 1 /f | Out-Null; Write-Host "All telemetry, VM, GameDVR & policy tweaks applied." -ForegroundColor Green'
            }
        ]
    },
    {
        id: "popular_internet_requests",
        title: "Most Requested Windows 11 Settings & Hidden Shortcuts",
        icon: "fa-solid fa-fire",
        badge: "Popular Tweaks",
        items: [
            {
                id: "cfg_pop_this_pc",
                title: "Open File Explorer to 'This PC' (Instead of Home)",
                desc: "Changes File Explorer default start page to This PC (use /d 2 to revert to Home).",
                type: "CMD / PowerShell",
                cmd: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced" /v LaunchTo /t REG_DWORD /d 1 /f'
            },
            {
                id: "cfg_pop_bing_search_off",
                title: "Disable Bing Web Search in Start Menu",
                desc: "Stops Start Menu search from sending queries to Bing or showing web results (sign out or restart Explorer to apply).",
                type: "CMD / PowerShell",
                cmd: 'reg add "HKCU\\Software\\Policies\\Microsoft\\Windows\\Explorer" /v DisableSearchBoxSuggestions /t REG_DWORD /d 1 /f'
            },
            {
                id: "cfg_pop_clock_seconds",
                title: "Show Seconds in Taskbar Clock (Win11 22H2+)",
                desc: "Displays seconds on the system tray clock (use /d 0 to hide seconds again).",
                type: "CMD / PowerShell",
                cmd: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced" /v ShowSecondsInSystemClock /t REG_DWORD /d 1 /f'
            },
            {
                id: "cfg_pop_hidden_files",
                title: "Show Hidden Files & Folders in Explorer",
                desc: "Immediately reveals hidden files and folders (use /d 2 to hide them again).",
                type: "CMD / PowerShell",
                cmd: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced" /v Hidden /t REG_DWORD /d 1 /f'
            },
            {
                id: "cfg_pop_classic_context",
                title: "Enable Classic Windows 10 Right-Click Menu",
                desc: "Brings back the full classic right-click context menu without 'Show more options' (restart Explorer after running).",
                type: "CMD / PowerShell",
                cmd: 'reg add "HKCU\\Software\\Classes\\CLSID\\{86ca1aa0-34aa-4e8b-a509-50c905bae2a2}\\InprocServer32" /f /ve'
            },
            {
                id: "cfg_pop_win11_context",
                title: "Restore Default Windows 11 Right-Click Menu (Undo)",
                desc: "Removes the classic context menu override and restores the modern Windows 11 right-click menu.",
                type: "CMD / PowerShell",
                cmd: 'reg delete "HKCU\\Software\\Classes\\CLSID\\{86ca1aa0-34aa-4e8b-a509-50c905bae2a2}" /f'
            },
            {
                id: "cfg_pop_fast_startup_off",
                title: "Disable Fast Startup (Clean Shutdowns)",
                desc: "Prevents hybrid hibernation on shutdown, fixing driver glitches and dual-boot drive locks (use /d 1 to re-enable).",
                type: "CMD (Admin)",
                cmd: 'reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Power" /v HiberbootEnabled /t REG_DWORD /d 0 /f'
            },
            {
                id: "cfg_pop_hibernate_off",
                title: "Disable Hibernation & Delete hiberfil.sys",
                desc: "Frees several GBs of SSD space on Tiny11 by turning off hibernation (run 'powercfg /hibernate on' to restore).",
                type: "CMD (Admin)",
                cmd: "powercfg /hibernate off"
            },
            {
                id: "cfg_pop_reserved_storage_off",
                title: "Disable Windows Reserved Storage (~7 GB Free)",
                desc: "Reclaims the hidden ~7 GB partition cache Windows reserves for updates (reversible with /State:Enabled).",
                type: "CMD (Admin)",
                cmd: "DISM /Online /Set-ReservedStorageState /State:Disabled"
            },
            {
                id: "cfg_pop_long_paths",
                title: "Enable Win32 Long File Paths (>260 Chars)",
                desc: "Removes the legacy 260-character MAX_PATH limit for dev tools, Node.js, Python, and Git.",
                type: "CMD (Admin)",
                cmd: 'reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\FileSystem" /v LongPathsEnabled /t REG_DWORD /d 1 /f'
            },
            {
                id: "cfg_pop_env_vars",
                title: "Edit System & User Environment Variables",
                desc: "Opens the Environment Variables dialog directly without navigating through System Properties.",
                type: "Run (Win + R)",
                cmd: "rundll32.exe sysdm.cpl,EditEnvironmentVariables"
            },
            {
                id: "cfg_pop_sound_classic",
                title: "Classic Sound Control Panel (mmsys.cpl)",
                desc: "Opens the classic Sound window for Playback/Recording devices, spatial audio, and Communications ducking.",
                type: "Run (Win + R)",
                cmd: "mmsys.cpl"
            },
            {
                id: "cfg_pop_app_volume",
                title: "Per-App Volume & Audio Device Mixer",
                desc: "Opens Windows App Volume & Device Preferences to assign output/input devices per running app.",
                type: "Run / URI",
                cmd: "ms-settings:apps-volume"
            },
            {
                id: "cfg_pop_display_adv",
                title: "Advanced Display Info & Refresh Rate (Hz)",
                desc: "Jumps directly to Advanced Display to switch monitor refresh rate, HDR, and Dynamic Refresh Rate.",
                type: "Run / URI",
                cmd: "ms-settings:display-advanced"
            },
            {
                id: "cfg_pop_night_light",
                title: "Night Light (Blue Light Filter)",
                desc: "Opens Night Light settings to adjust color temperature and sunset-to-sunrise schedule.",
                type: "Run / URI",
                cmd: "ms-settings:nightlight"
            },
            {
                id: "cfg_pop_control_panel",
                title: "Classic Windows Control Panel",
                desc: "Opens the traditional Control Panel directly.",
                type: "Run (Win + R)",
                cmd: "control.exe"
            },
            {
                id: "cfg_pop_optimize_drives",
                title: "Defragment & Optimize Drives (SSD TRIM)",
                desc: "Opens Optimize Drives to manually run TRIM on NVMe/SATA SSDs or check schedule.",
                type: "Run (Win + R)",
                cmd: "dfrgui.exe"
            },
            {
                id: "cfg_pop_bios_reboot",
                title: "Reboot Directly into UEFI / BIOS Firmware",
                desc: "Restarts the PC immediately straight into motherboard UEFI/BIOS settings (no key-spamming needed).",
                type: "CMD (Admin)",
                cmd: "shutdown /r /fw /t 0"
            },
            {
                id: "cfg_pop_god_mode",
                title: "Create Desktop 'God Mode' Control Folder",
                desc: "Creates a Desktop folder containing 200+ classic Windows settings and admin tools in one searchable list.",
                type: "PowerShell",
                cmd: 'New-Item -Path "$env:USERPROFILE\\Desktop\\GodMode.{ED7BA470-8E54-465E-825C-99712043E01C}" -ItemType Directory -Force'
            },
            {
                id: "cfg_pop_wifi_passwords",
                title: "List Saved Wi-Fi Profiles",
                desc: "Shows all saved Wi-Fi networks (run 'netsh wlan show profile name=\"SSID\" key=clear' to view a saved password).",
                type: "CMD / Terminal",
                cmd: "netsh wlan show profiles"
            },
            {
                id: "cfg_pop_activation_check",
                title: "Check Windows Activation Status",
                desc: "Displays whether Windows is permanently activated or shows license expiration details (or use ms-settings:activation).",
                type: "Run / CMD",
                cmd: "slmgr /xpr"
            },
            {
                id: "cfg_pop_recovery",
                title: "Windows Recovery & Advanced Startup",
                desc: "Opens Recovery settings for Advanced Startup (Safe Mode / Troubleshoot) and Reset options.",
                type: "Run / URI",
                cmd: "ms-settings:recovery"
            }
        ]
    }
];

// ---------------------------------------------------------------------
// STATE MANAGEMENT & UTILITIES
// ---------------------------------------------------------------------

let state = {};

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getProfileDefaults() {
    const essentialObj = {};
    ESSENTIAL_TWEAKS.forEach(t => essentialObj[t.id] = t.checked);

    const advancedObj = {};
    ADVANCED_TWEAKS.forEach(t => advancedObj[t.id] = t.checked);

    const prefObj = {};
    CUSTOMIZE_PREFERENCES_DEFAULT.forEach(p => prefObj[p.id] = p.state);

    const appsObj = {};
    APPS_LIST.forEach(a => appsObj[a.id] = true);

    return {
        essential: essentialObj,
        advanced: advancedObj,
        preferences: prefObj,
        selectedApps: appsObj,
        configChecks: {},
        dns: "AdGuard_Ads_Trackers_Malware_Adult",
        mpo: "Enabled",
        activeTab: "winutils",
        lockdownOS: "tiny11"
    };
}

function loadState() {
    const defaults = getProfileDefaults();
    try {
        const storedRaw = localStorage.getItem(STORAGE_KEY);
        if (storedRaw) {
            const parsed = JSON.parse(storedRaw);
            state = {
                ...defaults,
                ...parsed,
                essential: { ...defaults.essential, ...(parsed.essential || {}) },
                advanced: { ...defaults.advanced, ...(parsed.advanced || {}) },
                preferences: { ...defaults.preferences, ...(parsed.preferences || {}) },
                selectedApps: { ...defaults.selectedApps, ...(parsed.selectedApps || {}) },
                configChecks: { ...(parsed.configChecks || {}) }
            };
        } else {
            state = defaults;
        }
    } catch (e) {
        state = defaults;
    }
}

function saveState() {
    try {
        const dnsElem = document.getElementById('dns-select');
        if (dnsElem) state.dns = dnsElem.value;

        const mpoElem = document.getElementById('mpo-select');
        if (mpoElem) state.mpo = mpoElem.value;

        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
    updateCounters();
}

// ---------------------------------------------------------------------
// RENDER LOGIC
// ---------------------------------------------------------------------

function renderTweaks() {
    const essentialContainer = document.getElementById('essential-tweaks-list');
    essentialContainer.innerHTML = ESSENTIAL_TWEAKS.map(t => {
        const isChecked = state.essential[t.id] !== undefined ? state.essential[t.id] : t.checked;
        const tip = escapeHtml(t.note || t.label);
        return `
            <label class="flex items-center space-x-2 text-xs text-gray-200 cursor-pointer hover:text-white py-0.5">
                <input type="checkbox" onchange="toggleTweak('essential', '${t.id}', this.checked)" ${isChecked ? 'checked' : ''} class="win-checkbox">
                <span class="leading-tight">${escapeHtml(t.label)}</span>
                <span class="text-cyan-400 text-[10px] cursor-help" title="${tip}">(?)</span>
            </label>
        `;
    }).join('');

    const advancedContainer = document.getElementById('advanced-tweaks-list');
    advancedContainer.innerHTML = ADVANCED_TWEAKS.map(t => {
        const isChecked = state.advanced[t.id] !== undefined ? state.advanced[t.id] : t.checked;
        const tip = escapeHtml(t.note ? `Caution: ${t.note}` : `Caution tweak: ${t.label}`);
        return `
            <label class="flex items-center space-x-2 text-xs text-gray-200 cursor-pointer hover:text-white py-0.5">
                <input type="checkbox" onchange="toggleTweak('advanced', '${t.id}', this.checked)" ${isChecked ? 'checked' : ''} class="win-checkbox">
                <span class="leading-tight">${escapeHtml(t.label)}</span>
                <span class="text-cyan-400 text-[10px] cursor-help" title="${tip}">(?)</span>
            </label>
        `;
    }).join('');

    const prefContainer = document.getElementById('customize-preferences-list');
    prefContainer.innerHTML = CUSTOMIZE_PREFERENCES_DEFAULT.map(p => {
        const isOn = state.preferences[p.id] !== undefined ? state.preferences[p.id] : p.state;
        return `
            <div class="flex items-center justify-between py-0.5">
                <span class="text-xs text-gray-200">${escapeHtml(p.label)}</span>
                <label class="toggle-switch">
                    <input type="checkbox" onchange="togglePreference('${p.id}', this.checked)" ${isOn ? 'checked' : ''}>
                    <span class="slider"></span>
                </label>
            </div>
        `;
    }).join('');

    const dnsSelect = document.getElementById('dns-select');
    if (dnsSelect) dnsSelect.value = state.dns || "AdGuard_Ads_Trackers_Malware_Adult";

    const mpoSelect = document.getElementById('mpo-select');
    if (mpoSelect) mpoSelect.value = state.mpo || "Enabled";

    updateCounters();
}

function toggleTweak(category, id, value) {
    state[category][id] = value;
    saveState();
}

function togglePreference(id, value) {
    state.preferences[id] = value;
    saveState();
}

function resetTweaksToDefaults() {
    const defaults = getProfileDefaults();
    state.essential = defaults.essential;
    state.advanced = defaults.advanced;
    state.preferences = defaults.preferences;
    state.dns = defaults.dns;
    state.mpo = defaults.mpo;
    saveState();
    renderTweaks();
}

function updateCounters() {
    const essChecked = ESSENTIAL_TWEAKS.filter(t => state.essential[t.id]).length;
    const advChecked = ADVANCED_TWEAKS.filter(t => state.advanced[t.id]).length;
    const appsChecked = APPS_LIST.filter(a => state.selectedApps[a.id]).length;

    const essCountElem = document.getElementById('essential-count');
    const advCountElem = document.getElementById('advanced-count');
    const appsSelectedElem = document.getElementById('apps-selected-count');
    const appsTotalElem = document.getElementById('apps-total-count');

    if (essCountElem) essCountElem.textContent = essChecked;
    if (advCountElem) advCountElem.textContent = advChecked;
    if (appsSelectedElem) appsSelectedElem.textContent = appsChecked;
    if (appsTotalElem) appsTotalElem.textContent = APPS_LIST.length;
}

function renderApps() {
    const container = document.getElementById('apps-grid-container');
    const categories = {};
    APPS_LIST.forEach(app => {
        if (!categories[app.category]) categories[app.category] = [];
        categories[app.category].push(app);
    });

    container.innerHTML = Object.keys(categories).map(catName => `
        <div class="bg-ctt-panel p-3 rounded-lg border border-ctt-border">
            <h3 class="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2.5 pb-1 border-b border-ctt-border/50 flex items-center justify-between">
                <span>${escapeHtml(catName)}</span>
                <span class="text-[10px] font-normal text-ctt-muted">${categories[catName].length} apps</span>
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                ${categories[catName].map(app => `
                    <div class="p-2.5 rounded bg-ctt-card border border-ctt-border flex items-center justify-between">
                        <div class="flex items-center space-x-2.5">
                            <div class="w-7 h-7 rounded bg-ctt-buttonBg flex items-center justify-center text-cyan-400">
                                <i class="${app.icon} text-base"></i>
                            </div>
                            <div>
                                <div class="text-xs font-semibold text-gray-200">${escapeHtml(app.name)}</div>
                                <div class="text-[10px] text-ctt-muted">${escapeHtml(app.desc)}</div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');

    updateCounters();
}



// Realistic Expected Outputs for Config Items
const CONFIG_EXPECTED_OUTPUTS = {
    cfg_visual_effects: "[GUI Launched] Performance Options -> Visual Effects tab (Adjust for best performance + Smooth edges of screen fonts)",
    cfg_acc_visual: "[GUI Launched] Settings -> Accessibility -> Visual effects (Animation & Transparency toggles)",
    cfg_high_perf_plan: "(Silent on success; returns to prompt)\nNote: On Modern Standby (S0ix) laptops without legacy schemes:\nThe power scheme, subgroup or setting specified does not exist.",
    cfg_power_settings: "[GUI Launched] Settings -> System -> Power & battery",
    cfg_powercfg_cpl: "[GUI Launched] Control Panel -> Hardware and Sound -> Power Options",
    cfg_game_mode: "[GUI Launched] Settings -> Gaming -> Game Mode",
    cfg_gpu_hags: "[GUI Launched] Settings -> System -> Display -> Graphics (HAGS & GPU Preference)",
    cfg_startup_apps: "[GUI Launched] Settings -> Apps -> Startup",
    cfg_task_manager: "[GUI Launched] Task Manager (taskmgr.exe)",
    cfg_lockscreen_uri: "[GUI Launched] Settings -> Personalization -> Lock screen",
    cfg_lockscreen_disable_reg: "NoLockScreen : 1\nPSPath       : Microsoft.PowerShell.Core\\Registry::HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\Personalization\nPSChildName  : Personalization\nPSProvider   : Microsoft.PowerShell.Core\\Registry",
    cfg_lockscreen_restore_reg: "(Silent on success — NoLockScreen removed; returns cleanly to PS C:\\WINDOWS\\system32>)",
    cfg_desktop_bg: "[GUI Launched] Settings -> Personalization -> Background",
    cfg_colors_uri: "[GUI Launched] Settings -> Personalization -> Colors",
    cfg_classic_desk: "[GUI Launched] Desktop Icon Settings dialog (This PC, Recycle Bin, Control Panel checkboxes)",
    cfg_taskbar_settings: "[GUI Launched] Settings -> Personalization -> Taskbar",
    cfg_end_task: "[GUI Launched] Settings -> System -> For developers (Taskbar -> End Task toggle)",
    cfg_display: "[GUI Launched] Settings -> System -> Display",
    cfg_fonts: "[GUI Launched] Settings -> Personalization -> Fonts",
    cfg_screensaver: "[GUI Launched] Screen Saver Settings dialog",
    cfg_cleanmgr: "[GUI Launched] Disk Cleanup: Drive Selection -> Cleanmgr window",
    cfg_ps_temp_purge: "(Deletes unlocked files in %TEMP%, C:\\Windows\\Temp, and empties Recycle Bin; in-use files skipped silently)",
    cfg_user_temp_dir: "[GUI Launched] File Explorer -> C:\\Users\\<YourUser>\\AppData\\Local\\Temp",
    cfg_wsreset: "(Blank console clears Microsoft Store cache -> automatically opens Microsoft Store window)",
    cfg_dism_cleanup: "Deployment Image Servicing and Management tool\nVersion: 10.0.26100.1150\n\nImage Version: 10.0.26100.2605\n\n[==========================100.0%==========================]\nThe operation completed successfully.",
    cfg_storagesense_uri: "[GUI Launched] Settings -> System -> Storage (Storage Sense & Temporary files)",
    cfg_sysdm_props: "[GUI Launched] System Properties dialog (Computer Name, Hardware, Advanced, System Protection)",
    cfg_advanced_system: "[GUI Launched] System Properties -> Advanced tab (Performance, User Profiles, Startup and Recovery)",
    cfg_system_protection: "[GUI Launched] System Properties -> System Protection tab (Restore Points & Configure)",
    cfg_services_msc: "[GUI Launched] Microsoft Management Console -> Services (Local)",
    cfg_gpedit_regedit: "[GUI Launched] Local Group Policy Editor (Pro/Enterprise; home editions lack gpedit.msc)",
    cfg_devmgmt: "[GUI Launched] Microsoft Management Console -> Device Manager",
    cfg_msinfo: "[GUI Launched] System Information (msinfo32) -> System Summary",
    cfg_netplwiz: "[GUI Launched] User Accounts dialog (Users for this computer)",
    cfg_resmon: "[GUI Launched] Resource Monitor (CPU, Memory, Disk, Network live graphs)",
    cfg_disk_management: "[GUI Launched] Microsoft Management Console -> Disk Management",
    cfg_appwiz: "[GUI Launched] Control Panel -> Programs and Features (Classic Win32 Uninstall list)",
    cfg_folder_options: "[GUI Launched] File Explorer Options dialog (General, View, Search tabs)",
    cfg_msconfig: "[GUI Launched] System Configuration (General, Boot, Services, Startup, Tools)",
    cfg_optional_features: "[GUI Launched] Windows Features dialog (Turn Windows features on or off)",
    cfg_reliability: "[GUI Launched] Reliability Monitor (Application/Windows failures & stability index)",
    cfg_event_viewer: "[GUI Launched] Microsoft Management Console -> Event Viewer",
    cfg_uac: "[GUI Launched] User Account Control Settings slider dialog",
    cfg_custom_cursor: "[GUI Launched] Mouse Properties -> Pointers tab",
    cfg_touchpad: "[GUI Launched] Settings -> Bluetooth & devices -> Touchpad",
    cfg_network_uris: "[GUI Launched] Settings -> Network & internet",
    cfg_wifi: "[GUI Launched] Settings -> Network & internet -> Wi-Fi",
    cfg_mobile_hotspot: "[GUI Launched] Settings -> Network & internet -> Mobile hotspot",
    cfg_bluetooth: "[GUI Launched] Settings -> Bluetooth & devices",
    cfg_ncpa_flush: "[GUI Launched] Control Panel -> Network Connections (Wi-Fi / Ethernet adapters)",
    cfg_defender_uri: "[GUI Launched] Windows Security app (Virus & threat protection, Firewall)",
    cfg_privacy: "[GUI Launched] Settings -> Privacy & security",
    cfg_privacy_location: "[GUI Launched] Settings -> Privacy & security -> Location",
    cfg_default_apps: "[GUI Launched] Settings -> Apps -> Default apps",
    cfg_uninstall: "[GUI Launched] Settings -> Apps -> Installed apps",
    cfg_brave_debloat_cmd: "(Silent on success; creates HKLM\\SOFTWARE\\Policies\\BraveSoftware\\Brave with Rewards/Wallet/VPN=1 & AIChat=0. Restart Brave to verify at brave://policy)",
    cfg_oobe_bypass_reboot: "The operation completed successfully.\n(PC restarts back into OOBE showing 'I don't have internet' on supported Win11 builds)",
    cfg_notifications: "[GUI Launched] Settings -> System -> Notifications",
    cfg_focus: "[GUI Launched] Settings -> System -> Focus / Do not disturb",
    cfg_start_recs: "[GUI Launched] Settings -> Personalization -> Start",
    cfg_clipboard: "[GUI Launched] Settings -> System -> Clipboard",
    cfg_multitasking: "[GUI Launched] Settings -> System -> Multitasking",
    cfg_sound: "[GUI Launched] Settings -> System -> Sound",
    cfg_accessibility: "[GUI Launched] Settings -> Accessibility",
    cfg_sticky_keys: "[GUI Launched] Settings -> Accessibility -> Keyboard",
    cfg_region: "[GUI Launched] Settings -> Time & language -> Language & region",
    cfg_time: "[GUI Launched] Settings -> Time & language -> Date & time",
    cfg_update_policy: "[GUI Launched] Settings -> Windows Update",
    cfg_backup_policy_keys: "The operation completed successfully.  (WindowsUpdate.reg)\nThe operation completed successfully.  (WindowsStore.reg)\nThe operation completed successfully.  (EdgeUpdate.reg)\n(Missing keys print: Not present: HKLM\\SOFTWARE\\Policies\\...)",
    cfg_verify_update_policies: "ExcludeWUDriversInQualityUpdate : 1\nTargetReleaseVersion            : 1\nTargetReleaseVersionInfo        : 24H2\n\nNoAutoUpdate                  : 1\nAUOptions                     : 2\nNoAutoRebootWithLoggedOnUsers : 1",
    cfg_verify_store_edge: "AutoDownload                 : 2\nPSPath                       : ...\\Policies\\Microsoft\\WindowsStore\n\nAutoUpdateCheckPeriodMinutes : 0\nUpdateDefault                : 0\nPSPath                       : ...\\Policies\\Microsoft\\EdgeUpdate",
    cfg_verify_defender: "AntivirusEnabled              : True\nRealTimeProtectionEnabled     : True\nAntivirusSignatureVersion     : 1.463.261.0\nAntivirusSignatureLastUpdated : 11/28/2026 8:15:12 AM",
    cfg_defender_update: "(Checks Microsoft Update / MMPC and downloads latest intelligence definitions silently; returns cleanly to PS C:\\>)",
    cfg_restore_store_edge_policies: "(Silent on success; WindowsStore & EdgeUpdate policy keys removed)",
    cfg_restore_point: "(Creates restore point 'Before MyUtils tweaks' silently when System Protection is ON; otherwise prints WARNING: System Restore is disabled on drive C:\\)",
    cfg_custom_telemetry_tasks: "Disabled: \\Microsoft\\Windows\\Application Experience\\Microsoft Compatibility Appraiser\nDisabled: \\Microsoft\\Windows\\Application Experience\\ProgramDataUpdater\nDisabled: \\Microsoft\\Windows\\Application Experience\\StartupAppTask\nDisabled: \\Microsoft\\Windows\\Autochk\\Proxy\nDisabled: \\Microsoft\\Windows\\Customer Experience Improvement Program\\Consolidator\nDisabled: \\Microsoft\\Windows\\Customer Experience Improvement Program\\UsbCeip\nDisabled: \\Microsoft\\Windows\\DiskDiagnostic\\Microsoft-Windows-DiskDiagnosticDataCollector\nDisabled: \\Microsoft\\Windows\\Feedback\\Siuf\\DmClient\nDisabled: \\Microsoft\\Windows\\Feedback\\Siuf\\DmClientOnScenarioDownload",
    cfg_custom_disable_hyperv_vm: "Path          : \nOnline        : True\nRestartNeeded : True\n(Disables Hyper-V, VirtualMachinePlatform, HypervisorPlatform, Windows Sandbox & WSL; reboot once to finalize)",
    cfg_custom_disable_gamedvr: "The operation completed successfully.\nThe operation completed successfully.\nThe operation completed successfully.",
    cfg_custom_telemetry_policy: "The operation completed successfully.\nThe operation completed successfully.",
    cfg_custom_all_in_one_bundle: "All telemetry, VM, GameDVR & policy tweaks applied.\n(Reboot once to finalize optional virtualization feature changes)",
    cfg_pop_this_pc: "The operation completed successfully.",
    cfg_pop_bing_search_off: "The operation completed successfully.",
    cfg_pop_clock_seconds: "The operation completed successfully.",
    cfg_pop_hidden_files: "The operation completed successfully.",
    cfg_pop_classic_context: "The operation completed successfully.\n(Restart Explorer to see classic Windows 10 right-click menu)",
    cfg_pop_win11_context: "The operation completed successfully.\n(Restart Explorer to restore default Windows 11 right-click menu)",
    cfg_pop_fast_startup_off: "The operation completed successfully.",
    cfg_pop_hibernate_off: "(Silent on success — C:\\hiberfil.sys removed and hibernation disabled)",
    cfg_pop_reserved_storage_off: "Deployment Image Servicing and Management tool\nVersion: 10.0.26100.1150\n\nImage Version: 10.0.26100.2605\n\nThe operation completed successfully.",
    cfg_pop_long_paths: "The operation completed successfully.",
    cfg_pop_env_vars: "[GUI Launched] Environment Variables dialog (User variables + System variables)",
    cfg_pop_sound_classic: "[GUI Launched] Sound Control Panel dialog (Playback, Recording, Sounds, Communications)",
    cfg_pop_app_volume: "[GUI Launched] Settings -> System -> Sound -> Volume mixer",
    cfg_pop_display_adv: "[GUI Launched] Settings -> System -> Display -> Advanced display",
    cfg_pop_night_light: "[GUI Launched] Settings -> System -> Display -> Night light",
    cfg_pop_control_panel: "[GUI Launched] Control Panel -> All Control Panel Items",
    cfg_pop_optimize_drives: "[GUI Launched] Optimize Drives (dfrgui) window",
    cfg_pop_bios_reboot: "(PC restarts immediately straight into motherboard UEFI / BIOS firmware setup)",
    cfg_pop_god_mode: "    Directory: C:\\Users\\<YourUser>\\Desktop\n\nMode                 LastWriteTime         Length Name\n----                 -------------         ------ ----\nd-----        11/28/2026  10:15 PM                GodMode.{ED7BA470-8E54-465E-825C-99712043E01C}",
    cfg_pop_wifi_passwords: "Profiles on interface Wi-Fi:\n\nGroup policy profiles (read only)\n---------------------------------\n    <None>\n\nUser profiles\n-------------\n    All User Profile     : HomeWiFi_5G\n    All User Profile     : PhoneHotspot",
    cfg_pop_activation_check: "[GUI Dialog] Windows Script Host: Windows(R), Professional edition: The machine is permanently activated.",
    cfg_pop_recovery: "[GUI Launched] Settings -> System -> Recovery (Reset this PC, Advanced startup)"
};

function getConfigExpectedOutput(item) {
    return CONFIG_EXPECTED_OUTPUTS[item.id] || `[Executed ${item.type}] ${item.cmd}`;
}

function renderConfig() {
    const container = document.getElementById('config-grid');
    if (!container) return;

    const searchInput = document.getElementById('config-search');
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';

    let totalItems = 0;
    let doneItems = 0;

    const sectionsHtml = CONFIG_SECTIONS.map(section => {
        section.items.forEach(item => {
            totalItems++;
            if (state.configChecks[item.id]) doneItems++;
        });

        const filteredItems = section.items.filter(item => {
            if (!query) return true;
            return item.title.toLowerCase().includes(query) ||
                   item.desc.toLowerCase().includes(query) ||
                   item.cmd.toLowerCase().includes(query) ||
                   item.type.toLowerCase().includes(query);
        });

        if (filteredItems.length === 0) return '';

        const itemsHtml = filteredItems.map(item => {
            const isDone = !!state.configChecks[item.id];
            const badgeColor = item.type.includes('Terminal') || item.type.includes('PowerShell') || item.type.includes('OOBE') || item.type.includes('CMD')
                ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700/60'
                : 'bg-cyan-950/80 text-cyan-300 border-cyan-700/60';
            const expectedText = getConfigExpectedOutput(item);

            return `
                <div class="p-3 rounded-lg bg-ctt-card border ${isDone ? 'border-cyan-500/60 bg-cyan-950/15' : 'border-ctt-border'} hover:border-cyan-500/40 transition flex flex-col justify-between gap-2">
                    <div class="flex items-start justify-between gap-2">
                        <label class="flex items-start space-x-2.5 cursor-pointer flex-1">
                            <input type="checkbox" onchange="toggleConfigCheck('${item.id}', this.checked)" ${isDone ? 'checked' : ''} class="win-checkbox mt-0.5 shrink-0">
                            <div>
                                <div class="text-xs font-semibold ${isDone ? 'text-cyan-300 line-through opacity-80' : 'text-gray-100'}">${escapeHtml(item.title)}</div>
                                <p class="text-[11px] text-ctt-muted mt-0.5 leading-relaxed">${escapeHtml(item.desc)}</p>
                            </div>
                        </label>
                        <span class="text-[10px] font-mono px-2 py-0.5 rounded border ${badgeColor} shrink-0">${escapeHtml(item.type)}</span>
                    </div>

                    <div class="flex items-center justify-between gap-2 bg-[#0b0e14] border border-ctt-border/80 rounded px-2.5 py-1.5 font-mono text-[11px]">
                        <code id="cmd-${item.id}" class="text-cyan-300 overflow-x-auto whitespace-nowrap select-all flex-1">${escapeHtml(item.cmd)}</code>
                        <div class="flex items-center gap-1.5 shrink-0">
                            <button onclick="copyScript('cmd-${item.id}', this)" class="px-2 py-0.5 rounded bg-ctt-buttonBg hover:bg-ctt-buttonHover text-gray-200 border border-ctt-border text-[10px] flex items-center gap-1 transition" title="Copy Command">
                                <i class="fa-regular fa-copy text-cyan-400"></i> Copy
                            </button>
                        </div>
                    </div>

                    <details class="text-[11px]">
                        <summary class="cursor-pointer text-ctt-muted hover:text-cyan-300 select-none">Expected output</summary>
                        <pre class="mt-1.5 rounded bg-[#080a0e] border border-ctt-border/60 p-2 font-mono text-[11px] text-cyan-300 overflow-x-auto whitespace-pre-wrap">${escapeHtml(expectedText)}</pre>
                    </details>
                </div>
            `;
        }).join('');

        return `
            <div class="bg-ctt-panel p-3.5 rounded-lg border border-ctt-border space-y-3">
                <div class="flex items-center justify-between border-b border-ctt-border/60 pb-2">
                    <h3 class="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                        <i class="${section.icon}"></i> ${escapeHtml(section.title)}
                    </h3>
                    <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-ctt-card border border-ctt-border text-gray-300">${escapeHtml(section.badge)}</span>
                </div>
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                    ${itemsHtml}
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = sectionsHtml || `<div class="bg-ctt-panel border border-ctt-border rounded-lg p-6 text-center text-xs text-ctt-muted">No matching Run commands or settings found for "${escapeHtml(query)}".</div>`;

    const doneEl = document.getElementById('config-done-count');
    const totalEl = document.getElementById('config-total-count');
    if (doneEl) doneEl.textContent = doneItems;
    if (totalEl) totalEl.textContent = totalItems;
}

function toggleConfigCheck(id, checked) {
    state.configChecks[id] = checked;
    saveState();
    renderConfig();
}

function resetConfigChecklist() {
    state.configChecks = {};
    saveState();
    renderConfig();
}

function setUltimatePerformance(enable) {
    const disableBtn = document.getElementById('btn-perf-disable');
    const enableBtn = document.getElementById('btn-perf-enable');
    if (enable) {
        enableBtn.classList.add('bg-cyan-950', 'text-cyan-300', 'border-cyan-600');
        disableBtn.classList.remove('bg-cyan-950', 'text-cyan-300', 'border-cyan-600');
        runPowerShellSim(
            "Ultimate Performance Plan (Preview)",
            "powercfg -duplicatescheme e9a42b02-d5df-448d-aa00-03f14749eb61",
            [
                "Power Scheme GUID: 381b4222-f694-41f0-9685-ff5bb260df2e  (Ultimate Performance)",
                "Note: Desktops only; not recommended for laptop battery life."
            ]
        );
    } else {
        disableBtn.classList.add('bg-cyan-950', 'text-cyan-300', 'border-cyan-600');
        enableBtn.classList.remove('bg-cyan-950', 'text-cyan-300', 'border-cyan-600');
        runPowerShellSim(
            "Restore Default Power Schemes (Preview)",
            "powercfg -restoredefaultschemes",
            [
                "(Silent on success — default Windows power schemes restored)",
                "Active Power Scheme GUID: 381b4222-f694-41f0-9685-ff5bb260df2e  (Balanced)"
            ]
        );
    }
}

function runOandO() {
    runPowerShellSim(
        "O&O ShutUp10++ Preview",
        "Start-Process -FilePath 'ShutUp10.exe' -ArgumentList '/apply:recommended' -Wait",
        [
            "(Applies O&O ShutUp10++ recommended privacy settings silently when ShutUp10.exe is present; exits with code 0)"
        ]
    );
}

// ---------------------------------------------------------------------
// TAB SWITCHING LOGIC
// ---------------------------------------------------------------------
function switchTab(tabId) {
    if (tabId === 'install' || tabId === 'tweaks') tabId = 'winutils';
    state.activeTab = tabId;
    saveState();

    document.querySelectorAll('.tab-page').forEach(el => {
        el.classList.remove('flex');
        el.classList.add('hidden');
    });
    const activePage = document.getElementById(`content-${tabId}`);
    if (activePage) {
        activePage.classList.remove('hidden');
        activePage.classList.add('flex');
    }

    const navButtons = document.querySelectorAll('nav button');
    navButtons.forEach(btn => {
        btn.className = "px-4 py-1.5 rounded font-medium transition-all text-gray-400 hover:text-white hover:bg-ctt-buttonHover flex items-center gap-2";
    });

    const activeBtn = document.getElementById(`tab-${tabId}`);
    if (activeBtn) {
        activeBtn.className = "px-4 py-1.5 rounded font-medium transition-all bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 flex items-center gap-2";
    }
}

function switchLockdownOS(osTarget) {
    state.lockdownOS = osTarget;
    saveState();

    const tiny11Guide = document.getElementById('guide-tiny11');
    const win11proGuide = document.getElementById('guide-win11pro');
    const subtabTiny11 = document.getElementById('subtab-tiny11');
    const subtabWin11pro = document.getElementById('subtab-win11pro');

    if (osTarget === 'tiny11') {
        tiny11Guide.classList.remove('hidden');
        win11proGuide.classList.add('hidden');
        subtabTiny11.className = "px-3 py-1 rounded text-xs font-semibold transition-all bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 flex items-center gap-2";
        subtabWin11pro.className = "px-3 py-1 rounded text-xs font-semibold transition-all text-gray-400 hover:text-white hover:bg-ctt-buttonHover flex items-center gap-2";
    } else {
        tiny11Guide.classList.add('hidden');
        win11proGuide.classList.remove('hidden');
        subtabWin11pro.className = "px-3 py-1 rounded text-xs font-semibold transition-all bg-blue-600/30 text-blue-300 border border-blue-500/40 flex items-center gap-2";
        subtabTiny11.className = "px-3 py-1 rounded text-xs font-semibold transition-all text-gray-400 hover:text-white hover:bg-ctt-buttonHover flex items-center gap-2";
    }
}

// ---------------------------------------------------------------------
// COPY TO CLIPBOARD HELPER
// ---------------------------------------------------------------------
function copyTextWithFeedback(textToCopy, btnElement) {
    const showSuccess = () => {
        if (!btnElement) return;
        const originalHtml = btnElement.innerHTML;
        btnElement.innerHTML = '<i class="fa-solid fa-check text-emerald-400"></i> Copied!';
        btnElement.classList.add('border-emerald-500/60', 'text-emerald-300');
        setTimeout(() => {
            btnElement.innerHTML = originalHtml;
            btnElement.classList.remove('border-emerald-500/60', 'text-emerald-300');
        }, 1800);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(showSuccess).catch(() => fallbackCopy(textToCopy, showSuccess));
    } else {
        fallbackCopy(textToCopy, showSuccess);
    }
}

function fallbackCopy(textToCopy, onSuccess) {
    const textarea = document.createElement('textarea');
    textarea.value = textToCopy;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
        onSuccess();
    } catch (err) {
        console.error('Failed to copy text:', err);
    }
    document.body.removeChild(textarea);
}

function copyScript(elementId, btnElement) {
    const el = document.getElementById(elementId);
    if (!el) return;
    const textToCopy = (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT')
        ? el.value
        : (el.innerText || el.textContent);
    copyTextWithFeedback(textToCopy, btnElement);
}

// ---------------------------------------------------------------------
// PREVIEW CONSOLE MODAL
// ---------------------------------------------------------------------

let terminalTimerId = null;

function runPowerShellSim(title, command, outputLines = [], promptPrefix = 'PS C:\\WINDOWS\\system32>') {
    if (terminalTimerId) {
        clearTimeout(terminalTimerId);
        terminalTimerId = null;
    }

    const modal = document.getElementById('terminal-modal');
    const body = document.getElementById('terminal-body');
    const titleElem = document.getElementById('terminal-title');
    const pBar = document.getElementById('terminal-progress-bar');
    const closeBtn = document.getElementById('terminal-close-btn');

    titleElem.textContent = `MyUtils Preview - ${title}`;
    body.innerHTML = '';
    pBar.style.width = '0%';
    closeBtn.disabled = true;
    closeBtn.classList.add('opacity-50', 'cursor-not-allowed');

    modal.classList.remove('hidden');

    const lines = [
        `<span class="text-gray-500"># Preview of expected Windows output (static HTML UI — does not execute on host)</span>`,
        `<br>`
    ];

    if (command) {
        lines.push(`<span class="text-cyan-400">${escapeHtml(promptPrefix)}</span> <span class="text-emerald-300">${escapeHtml(command)}</span>`);
    }

    if (outputLines.length > 0) {
        outputLines.forEach(line => {
            if (line === '') {
                lines.push(`<br>`);
            } else if (line.startsWith('PS ') || line.startsWith('C:\\') || line.startsWith('Win+R >')) {
                lines.push(`<span class="text-cyan-400">${escapeHtml(line)}</span>`);
            } else if (line.startsWith('[GUI ')) {
                lines.push(`<span class="text-amber-300 whitespace-pre-wrap">${escapeHtml(line)}</span>`);
            } else {
                lines.push(`<span class="text-gray-200 whitespace-pre-wrap">${escapeHtml(line)}</span>`);
            }
        });
    } else {
        lines.push(`<span class="text-gray-400">No items selected.</span>`);
    }

    lines.push(`<br><span class="text-cyan-400">${escapeHtml(promptPrefix)}</span> <span class="text-emerald-400">_</span>`);

    let i = 0;
    function printLine() {
        if (i < lines.length) {
            body.innerHTML += lines[i] + (lines[i] === '<br>' ? '' : '<br>');
            body.scrollTop = body.scrollHeight;
            i++;
            pBar.style.width = Math.min(100, Math.round((i / lines.length) * 100)) + '%';
            terminalTimerId = setTimeout(printLine, 35);
        } else {
            terminalTimerId = null;
            closeBtn.disabled = false;
            closeBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        }
    }
    printLine();
}

function closeTerminal() {
    if (terminalTimerId) {
        clearTimeout(terminalTimerId);
        terminalTimerId = null;
    }
    document.getElementById('terminal-modal').classList.add('hidden');
}

(function initTerminalBackdropClose() {
    const modal = document.getElementById('terminal-modal');
    if (!modal) return;
    let startedOnBackdrop = false;

    modal.addEventListener('pointerdown', (e) => {
        startedOnBackdrop = (e.target === modal);
    });
    modal.addEventListener('click', (e) => {
        if (startedOnBackdrop && e.target === modal) {
            closeTerminal();
        }
        startedOnBackdrop = false;
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeTerminal();
        }
    });
})();

const DNS_SERVERS_MAP = {
    Default: "DHCP (Automatic)",
    AdGuard_Ads_Trackers_Malware_Adult: "94.140.14.15, 94.140.15.16",
    AdGuard_Ads_Trackers: "94.140.14.14, 94.140.15.15",
    Cloudflare: "1.1.1.1, 1.0.0.1",
    Cloudflare_Malware: "1.1.1.2, 1.0.0.2",
    Cloudflare_Malware_Adult: "1.1.1.3, 1.0.0.3",
    Google: "8.8.8.8, 8.8.4.4",
    Quad9: "9.9.9.9, 149.112.112.112"
};

function executeTweaks(undo = false) {
    const outputLines = [];
    const essSelected = ESSENTIAL_TWEAKS.filter(t => state.essential[t.id]);
    const advSelected = ADVANCED_TWEAKS.filter(t => state.advanced[t.id]);

    if (essSelected.length === 0 && advSelected.length === 0) {
        runPowerShellSim(undo ? "Undo Selected Tweaks" : "Apply Selected Tweaks", "irm https://christitus.com/win | iex", ["No Essential or Advanced tweaks selected."]);
        return;
    }

    essSelected.forEach(t => {
        outputLines.push(`${undo ? 'Reverting' : 'Applying'} Essential: ${t.label} -> The operation completed successfully.`);
    });
    advSelected.forEach(t => {
        outputLines.push(`${undo ? 'Reverting' : 'Applying'} Advanced: ${t.label} -> The operation completed successfully.`);
    });

    outputLines.push('');
    const enabledPrefs = CUSTOMIZE_PREFERENCES_DEFAULT.filter(p => state.preferences[p.id]).map(p => p.label);
    outputLines.push(`Customize Preferences ON (${enabledPrefs.length}): ${enabledPrefs.join(', ') || 'None'}`);
    outputLines.push(`Set-DnsClientServerAddress -> ${state.dns} (${DNS_SERVERS_MAP[state.dns] || 'Custom'})`);
    outputLines.push(`OverlayTestMode (MPO) -> ${state.mpo === 'Disabled' ? '5 (MPO Disabled)' : 'Default (MPO Enabled)'}`);
    outputLines.push(`IPv6 Disabled: ${state.advanced.ipv6_disable ? 'Yes' : 'No'} | Classic Right-Click: ${state.advanced.right_click_prev_layout ? 'Yes' : 'No'}`);

    runPowerShellSim(undo ? "Undo Selected Tweaks" : "Apply Selected Tweaks", "irm https://christitus.com/win | iex", outputLines);
}



// Initialize on load
window.onload = function() {
    loadState();
    renderTweaks();
    renderApps();
    renderConfig();
    switchTab(state.activeTab || 'winutils');
    switchLockdownOS(state.lockdownOS || 'tiny11');
};
