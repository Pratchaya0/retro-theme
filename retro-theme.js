/**
 * Retro GTK2 Theme - JavaScript Components
 * Reusable UI component factory functions
 */

const RetroTheme = (function() {
    'use strict';

    // ==========================================
    // WINDOW COMPONENT
    // ==========================================
    function createWindow(options = {}) {
        const {
            title = 'Window',
            icon = null,
            width = 'auto',
            content = '',
            showControls = true,
            onClose = null,
            onMinimize = null,
            onMaximize = null
        } = options;

        const window = document.createElement('div');
        window.className = 'retro-window retro';
        if (width !== 'auto') window.style.width = width;

        window.innerHTML = `
            <div class="retro-titlebar">
                <div class="retro-titlebar-title">
                    ${icon ? `<img src="${icon}" class="retro-titlebar-icon" alt="">` : ''}
                    <span>${title}</span>
                </div>
                ${showControls ? `
                <div class="retro-titlebar-controls">
                    <button class="retro-titlebar-btn minimize" title="Minimize">─</button>
                    <button class="retro-titlebar-btn maximize" title="Maximize">□</button>
                    <button class="retro-titlebar-btn close" title="Close">×</button>
                </div>
                ` : ''}
            </div>
            <div class="retro-window-content">${content}</div>
        `;

        // Event handlers
        if (showControls) {
            window.querySelector('.close').addEventListener('click', () => {
                if (onClose) onClose();
                else window.remove();
            });
            window.querySelector('.minimize').addEventListener('click', () => {
                if (onMinimize) onMinimize();
            });
            window.querySelector('.maximize').addEventListener('click', () => {
                if (onMaximize) onMaximize();
                else window.classList.toggle('maximized');
            });
        }

        return window;
    }

    // ==========================================
    // MENUBAR COMPONENT
    // ==========================================
    function createMenuBar(menus = []) {
        const menuBar = document.createElement('div');
        menuBar.className = 'retro-menubar';

        menus.forEach(menu => {
            const dropdown = document.createElement('div');
            dropdown.className = 'retro-dropdown';
            
            const trigger = document.createElement('button');
            trigger.className = 'retro-menu-item';
            trigger.textContent = menu.label;
            dropdown.appendChild(trigger);

            if (menu.items && menu.items.length) {
                const content = document.createElement('div');
                content.className = 'retro-dropdown-content';
                
                menu.items.forEach(item => {
                    if (item.divider) {
                        const divider = document.createElement('div');
                        divider.className = 'retro-dropdown-divider';
                        content.appendChild(divider);
                    } else {
                        const btn = document.createElement('button');
                        btn.className = 'retro-dropdown-item';
                        btn.textContent = item.label;
                        if (item.onClick) btn.addEventListener('click', item.onClick);
                        if (item.disabled) btn.disabled = true;
                        content.appendChild(btn);
                    }
                });
                
                dropdown.appendChild(content);
            }

            menuBar.appendChild(dropdown);
        });

        return menuBar;
    }

    // ==========================================
    // TOOLBAR COMPONENT
    // ==========================================
    function createToolbar(groups = []) {
        const toolbar = document.createElement('div');
        toolbar.className = 'retro-toolbar';

        groups.forEach((group, groupIndex) => {
            if (groupIndex > 0) {
                const sep = document.createElement('div');
                sep.className = 'retro-toolbar-separator';
                toolbar.appendChild(sep);
            }

            const groupEl = document.createElement('div');
            groupEl.className = 'retro-toolbar-group';

            group.forEach(btn => {
                const button = document.createElement('button');
                button.className = 'retro-toolbar-btn';
                if (btn.pressed) button.classList.add('pressed');
                button.title = btn.title || '';
                button.innerHTML = btn.icon || '';
                if (btn.onClick) button.addEventListener('click', btn.onClick);
                groupEl.appendChild(button);
            });

            toolbar.appendChild(groupEl);
        });

        return toolbar;
    }

    // ==========================================
    // TABS COMPONENT
    // ==========================================
    function createTabs(tabs = [], options = {}) {
        const { closable = false, onClose = null, onChange = null } = options;
        
        const container = document.createElement('div');
        container.className = 'retro-tabs-container retro';

        const tabBar = document.createElement('div');
        tabBar.className = 'retro-tabs';

        const contentContainer = document.createElement('div');
        contentContainer.className = 'retro-tab-contents';

        tabs.forEach((tab, index) => {
            // Tab button
            const tabEl = document.createElement('button');
            tabEl.className = 'retro-tab';
            if (index === 0) tabEl.classList.add('active');
            tabEl.dataset.index = index;
            
            tabEl.innerHTML = `
                ${tab.icon ? `<span class="retro-tab-icon">${tab.icon}</span>` : ''}
                <span>${tab.label}</span>
                ${closable ? '<button class="retro-tab-close">×</button>' : ''}
            `;

            tabEl.addEventListener('click', (e) => {
                if (e.target.classList.contains('retro-tab-close')) {
                    if (onClose) onClose(index, tab);
                    tabEl.remove();
                    contentContainer.children[index]?.remove();
                    return;
                }
                
                tabBar.querySelectorAll('.retro-tab').forEach(t => t.classList.remove('active'));
                contentContainer.querySelectorAll('.retro-tab-content').forEach(c => c.classList.remove('active'));
                tabEl.classList.add('active');
                contentContainer.children[index]?.classList.add('active');
                if (onChange) onChange(index, tab);
            });

            tabBar.appendChild(tabEl);

            // Tab content
            const content = document.createElement('div');
            content.className = 'retro-tab-content';
            if (index === 0) content.classList.add('active');
            content.innerHTML = tab.content || '';
            contentContainer.appendChild(content);
        });

        container.appendChild(tabBar);
        container.appendChild(contentContainer);

        return container;
    }

    // ==========================================
    // BUTTON COMPONENT
    // ==========================================
    function createButton(text, options = {}) {
        const { variant = '', size = '', icon = null, onClick = null } = options;
        
        const btn = document.createElement('button');
        btn.className = `retro-btn ${variant} ${size}`.trim();
        btn.innerHTML = icon ? `${icon} ${text}` : text;
        if (onClick) btn.addEventListener('click', onClick);
        
        return btn;
    }

    // ==========================================
    // INPUT GROUP COMPONENT
    // ==========================================
    function createInputGroup(options = {}) {
        const { 
            value = '', 
            placeholder = '', 
            buttonText = 'Browse...', 
            onButtonClick = null,
            onChange = null,
            readonly = false
        } = options;

        const group = document.createElement('div');
        group.className = 'retro-input-group';

        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'retro-input';
        input.value = value;
        input.placeholder = placeholder;
        input.readOnly = readonly;
        if (onChange) input.addEventListener('input', (e) => onChange(e.target.value));

        const btn = document.createElement('button');
        btn.className = 'retro-btn';
        btn.textContent = buttonText;
        if (onButtonClick) btn.addEventListener('click', onButtonClick);

        group.appendChild(input);
        group.appendChild(btn);

        return group;
    }

    // ==========================================
    // LIST COMPONENT
    // ==========================================
    function createList(items = [], options = {}) {
        const { onSelect = null, selectedIndex = -1 } = options;

        const list = document.createElement('ul');
        list.className = 'retro-list retro-scroll';

        items.forEach((item, index) => {
            const li = document.createElement('li');
            li.className = 'retro-list-item';
            if (index === selectedIndex) li.classList.add('selected');
            li.textContent = typeof item === 'string' ? item : item.label;
            li.dataset.index = index;

            li.addEventListener('click', () => {
                list.querySelectorAll('.retro-list-item').forEach(i => i.classList.remove('selected'));
                li.classList.add('selected');
                if (onSelect) onSelect(index, item);
            });

            list.appendChild(li);
        });

        return list;
    }

    // ==========================================
    // DIALOG COMPONENT
    // ==========================================
    function createDialog(options = {}) {
        const {
            title = 'Dialog',
            content = '',
            buttons = [{ text: 'OK', variant: 'primary', onClick: null }],
            onClose = null
        } = options;

        const overlay = document.createElement('div');
        overlay.className = 'retro-dialog-overlay';

        const dialog = createWindow({
            title,
            width: '400px',
            showControls: true,
            onClose: () => {
                overlay.remove();
                if (onClose) onClose();
            }
        });
        dialog.classList.add('retro-dialog');

        const body = document.createElement('div');
        body.className = 'retro-dialog-body';
        body.innerHTML = content;

        const footer = document.createElement('div');
        footer.className = 'retro-dialog-footer';

        buttons.forEach(btnConfig => {
            const btn = createButton(btnConfig.text, {
                variant: btnConfig.variant || '',
                onClick: () => {
                    if (btnConfig.onClick) btnConfig.onClick();
                    if (btnConfig.closeOnClick !== false) overlay.remove();
                }
            });
            footer.appendChild(btn);
        });

        dialog.querySelector('.retro-window-content').appendChild(body);
        dialog.querySelector('.retro-window-content').appendChild(footer);
        overlay.appendChild(dialog);

        return overlay;
    }

    // ==========================================
    // PROGRESS BAR COMPONENT
    // ==========================================
    function createProgressBar(value = 0) {
        const container = document.createElement('div');
        container.className = 'retro-progress';

        const bar = document.createElement('div');
        bar.className = 'retro-progress-bar';
        bar.style.width = `${Math.min(100, Math.max(0, value))}%`;

        container.appendChild(bar);

        // Add methods to update
        container.setValue = (newValue) => {
            bar.style.width = `${Math.min(100, Math.max(0, newValue))}%`;
        };

        return container;
    }

    // ==========================================
    // STATUS BAR COMPONENT
    // ==========================================
    function createStatusBar(items = []) {
        const statusBar = document.createElement('div');
        statusBar.className = 'retro-statusbar';

        items.forEach(item => {
            const span = document.createElement('span');
            span.className = 'retro-statusbar-item';
            if (item.bordered) span.classList.add('bordered');
            span.textContent = item.text;
            statusBar.appendChild(span);
        });

        return statusBar;
    }

    // ==========================================
    // FRAME COMPONENT (Fieldset-like)
    // ==========================================
    function createFrame(label, content = '') {
        const frame = document.createElement('div');
        frame.className = 'retro-frame';
        frame.innerHTML = `
            <span class="retro-frame-label">${label}</span>
            <div class="retro-frame-content">${content}</div>
        `;
        return frame;
    }

    // ==========================================
    // COMMON SVG ICONS
    // ==========================================
    const icons = {
        newFile: `<svg width="16" height="16" viewBox="0 0 16 16"><rect x="2" y="1" width="10" height="14" fill="#f5f5dc" stroke="#333"/><path d="M8 1v4h4" fill="none" stroke="#333"/></svg>`,
        open: `<svg width="16" height="16" viewBox="0 0 16 16"><path d="M1 4h5l2 2h6v8H1z" fill="#e8c86e" stroke="#8b7355"/></svg>`,
        save: `<svg width="16" height="16" viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="12" fill="#4682b4" stroke="#333"/><rect x="4" y="2" width="6" height="5" fill="#333"/><rect x="4" y="9" width="8" height="4" fill="#f5f5f5"/></svg>`,
        undo: `<svg width="16" height="16" viewBox="0 0 16 16"><path d="M8 3L3 7l5 4V8c4 0 5 3 5 5 0-5-2-7-5-7V3z" fill="#4a6e8a"/></svg>`,
        redo: `<svg width="16" height="16" viewBox="0 0 16 16"><path d="M8 3l5 4-5 4V8c-4 0-5 3-5 5 0-5 2-7 5-7V3z" fill="#4a6e8a"/></svg>`,
        prev: `<svg width="16" height="16" viewBox="0 0 16 16"><path d="M10 3L5 8l5 5" fill="none" stroke="#c33" stroke-width="2"/></svg>`,
        next: `<svg width="16" height="16" viewBox="0 0 16 16"><path d="M6 3l5 5-5 5" fill="none" stroke="#c33" stroke-width="2"/></svg>`,
        refresh: `<svg width="16" height="16" viewBox="0 0 16 16"><path d="M13 8A5 5 0 1 1 8 3" fill="none" stroke="#2e8b57" stroke-width="2"/><path d="M8 1l3 2-3 2" fill="#2e8b57"/></svg>`,
        folder: `<svg width="16" height="16" viewBox="0 0 16 16"><path d="M1 3h5l1 2h7v9H1z" fill="#e8c86e" stroke="#8b7355"/></svg>`,
        file: `<svg width="16" height="16" viewBox="0 0 16 16"><rect x="3" y="1" width="10" height="14" fill="#fff" stroke="#666"/><line x1="5" y1="5" x2="11" y2="5" stroke="#999"/><line x1="5" y1="8" x2="11" y2="8" stroke="#999"/><line x1="5" y1="11" x2="9" y2="11" stroke="#999"/></svg>`,
        settings: `<svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="3" fill="none" stroke="#555" stroke-width="1.5"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.5 1.5M11.5 11.5L13 13M3 13l1.5-1.5M11.5 4.5L13 3" stroke="#555" stroke-width="1.5"/></svg>`
    };

    // Public API
    return {
        createWindow,
        createMenuBar,
        createToolbar,
        createTabs,
        createButton,
        createInputGroup,
        createList,
        createDialog,
        createProgressBar,
        createStatusBar,
        createFrame,
        icons
    };
})();

// Attach to window for browser usage
if (typeof window !== 'undefined') {
    window.RetroTheme = RetroTheme;
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RetroTheme;
}

