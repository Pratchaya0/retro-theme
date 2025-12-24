/**
 * Retro GTK2 Theme - Extended JavaScript Components
 * Additional UI component factory functions
 */

(function() {
    'use strict';
    
    // Wait for RetroTheme to be available
    if (typeof window.RetroTheme === 'undefined') {
        console.error('RetroTheme base library must be loaded first!');
        return;
    }
    
    const RetroTheme = window.RetroTheme;

    // ==========================================
    // ACCORDION
    // ==========================================
    RetroTheme.createAccordion = function(items = [], options = {}) {
        const { multiple = false, defaultOpen = [] } = options;
        
        const accordion = document.createElement('div');
        accordion.className = 'retro-accordion retro';
        
        items.forEach((item, index) => {
            const accordionItem = document.createElement('div');
            accordionItem.className = 'retro-accordion-item';
            if (defaultOpen.includes(index)) accordionItem.classList.add('open');
            
            const trigger = document.createElement('button');
            trigger.className = 'retro-accordion-trigger';
            trigger.textContent = item.title;
            
            const content = document.createElement('div');
            content.className = 'retro-accordion-content';
            content.innerHTML = item.content;
            
            trigger.addEventListener('click', () => {
                if (!multiple) {
                    accordion.querySelectorAll('.retro-accordion-item').forEach(i => {
                        if (i !== accordionItem) i.classList.remove('open');
                    });
                }
                accordionItem.classList.toggle('open');
            });
            
            accordionItem.appendChild(trigger);
            accordionItem.appendChild(content);
            accordion.appendChild(accordionItem);
        });
        
        return accordion;
    };

    // ==========================================
    // ALERT
    // ==========================================
    RetroTheme.createAlert = function(options = {}) {
        const { 
            variant = 'info', 
            title = '', 
            message = '', 
            icon = null,
            dismissible = false,
            onDismiss = null 
        } = options;
        
        const icons = {
            info: 'ℹ️',
            success: '✓',
            warning: '⚠️',
            danger: '✕'
        };
        
        const alert = document.createElement('div');
        alert.className = `retro-alert ${variant} retro`;
        alert.innerHTML = `
            <span class="retro-alert-icon">${icon || icons[variant] || ''}</span>
            <div class="retro-alert-content">
                ${title ? `<div class="retro-alert-title">${title}</div>` : ''}
                <div class="retro-alert-description">${message}</div>
            </div>
            ${dismissible ? '<button class="retro-btn sm" style="margin-left: auto;">×</button>' : ''}
        `;
        
        if (dismissible) {
            alert.querySelector('button').addEventListener('click', () => {
                alert.remove();
                if (onDismiss) onDismiss();
            });
        }
        
        return alert;
    };

    // ==========================================
    // AVATAR
    // ==========================================
    RetroTheme.createAvatar = function(options = {}) {
        const { 
            src = null, 
            alt = '', 
            initials = '', 
            size = 'md', 
            shape = 'square' 
        } = options;
        
        const avatar = document.createElement('div');
        avatar.className = `retro-avatar ${size} ${shape}`;
        
        if (src) {
            const img = document.createElement('img');
            img.src = src;
            img.alt = alt;
            img.onerror = () => {
                img.remove();
                avatar.textContent = initials || alt.charAt(0) || '?';
            };
            avatar.appendChild(img);
        } else {
            avatar.textContent = initials || alt.charAt(0) || '?';
        }
        
        return avatar;
    };

    RetroTheme.createAvatarGroup = function(avatars = [], options = {}) {
        const { max = 5 } = options;
        
        const group = document.createElement('div');
        group.className = 'retro-avatar-group';
        
        avatars.slice(0, max).forEach(avatarOptions => {
            group.appendChild(RetroTheme.createAvatar(avatarOptions));
        });
        
        if (avatars.length > max) {
            const more = RetroTheme.createAvatar({ 
                initials: `+${avatars.length - max}`,
                size: avatars[0]?.size || 'md'
            });
            group.appendChild(more);
        }
        
        return group;
    };

    // ==========================================
    // BADGE
    // ==========================================
    RetroTheme.createBadge = function(text, variant = '') {
        const badge = document.createElement('span');
        badge.className = `retro-badge ${variant}`;
        badge.textContent = text;
        return badge;
    };

    // ==========================================
    // BREADCRUMB
    // ==========================================
    RetroTheme.createBreadcrumb = function(items = [], options = {}) {
        const { separator = '›' } = options;
        
        const breadcrumb = document.createElement('nav');
        breadcrumb.className = 'retro-breadcrumb retro';
        
        items.forEach((item, index) => {
            const crumb = document.createElement('span');
            crumb.className = 'retro-breadcrumb-item';
            
            if (index === items.length - 1) {
                crumb.innerHTML = `<span class="retro-breadcrumb-current">${item.label}</span>`;
            } else {
                const link = document.createElement('a');
                link.className = 'retro-breadcrumb-link';
                link.href = item.href || '#';
                link.textContent = item.label;
                if (item.onClick) link.addEventListener('click', (e) => {
                    e.preventDefault();
                    item.onClick();
                });
                crumb.appendChild(link);
                
                const sep = document.createElement('span');
                sep.className = 'retro-breadcrumb-separator';
                sep.textContent = separator;
                crumb.appendChild(sep);
            }
            
            breadcrumb.appendChild(crumb);
        });
        
        return breadcrumb;
    };

    // ==========================================
    // BUTTON GROUP
    // ==========================================
    RetroTheme.createButtonGroup = function(buttons = [], options = {}) {
        const { vertical = false } = options;
        
        const group = document.createElement('div');
        group.className = `retro-btn-group ${vertical ? 'vertical' : ''}`;
        
        buttons.forEach(btnConfig => {
            const btn = RetroTheme.createButton(btnConfig.text, {
                variant: btnConfig.variant,
                onClick: btnConfig.onClick
            });
            group.appendChild(btn);
        });
        
        return group;
    };

    // ==========================================
    // CALENDAR
    // ==========================================
    RetroTheme.createCalendar = function(options = {}) {
        const { 
            selected = null, 
            onSelect = null,
            minDate = null,
            maxDate = null
        } = options;
        
        let currentDate = selected ? new Date(selected) : new Date();
        let selectedDate = selected ? new Date(selected) : null;
        
        const calendar = document.createElement('div');
        calendar.className = 'retro-calendar retro';
        
        function render() {
            const year = currentDate.getFullYear();
            const month = currentDate.getMonth();
            const today = new Date();
            
            const firstDay = new Date(year, month, 1).getDay();
            const daysInMonth = new Date(year, month + 1, 0).getDate();
            const daysInPrevMonth = new Date(year, month, 0).getDate();
            
            const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                               'July', 'August', 'September', 'October', 'November', 'December'];
            const dayNames = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
            
            let html = `
                <div class="retro-calendar-header">
                    <div class="retro-calendar-nav">
                        <button class="retro-calendar-nav-btn" data-action="prev-year">«</button>
                        <button class="retro-calendar-nav-btn" data-action="prev-month">‹</button>
                    </div>
                    <span class="retro-calendar-title">${monthNames[month]} ${year}</span>
                    <div class="retro-calendar-nav">
                        <button class="retro-calendar-nav-btn" data-action="next-month">›</button>
                        <button class="retro-calendar-nav-btn" data-action="next-year">»</button>
                    </div>
                </div>
                <div class="retro-calendar-weekdays">
                    ${dayNames.map(d => `<span class="retro-calendar-weekday">${d}</span>`).join('')}
                </div>
                <div class="retro-calendar-days">
            `;
            
            // Previous month days
            for (let i = firstDay - 1; i >= 0; i--) {
                html += `<span class="retro-calendar-day other-month" data-date="${year}-${month}-${daysInPrevMonth - i}">${daysInPrevMonth - i}</span>`;
            }
            
            // Current month days
            for (let day = 1; day <= daysInMonth; day++) {
                const date = new Date(year, month, day);
                const isToday = date.toDateString() === today.toDateString();
                const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();
                const classes = ['retro-calendar-day'];
                if (isToday) classes.push('today');
                if (isSelected) classes.push('selected');
                html += `<span class="${classes.join(' ')}" data-date="${year}-${month + 1}-${day}">${day}</span>`;
            }
            
            // Next month days
            const totalCells = firstDay + daysInMonth;
            const remaining = 42 - totalCells;
            for (let i = 1; i <= remaining; i++) {
                html += `<span class="retro-calendar-day other-month" data-date="${year}-${month + 2}-${i}">${i}</span>`;
            }
            
            html += '</div>';
            calendar.innerHTML = html;
            
            // Event listeners
            calendar.querySelectorAll('.retro-calendar-nav-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const action = btn.dataset.action;
                    if (action === 'prev-month') currentDate.setMonth(currentDate.getMonth() - 1);
                    if (action === 'next-month') currentDate.setMonth(currentDate.getMonth() + 1);
                    if (action === 'prev-year') currentDate.setFullYear(currentDate.getFullYear() - 1);
                    if (action === 'next-year') currentDate.setFullYear(currentDate.getFullYear() + 1);
                    render();
                });
            });
            
            calendar.querySelectorAll('.retro-calendar-day:not(.other-month)').forEach(day => {
                day.addEventListener('click', () => {
                    const [y, m, d] = day.dataset.date.split('-').map(Number);
                    selectedDate = new Date(y, m - 1, d);
                    if (onSelect) onSelect(selectedDate);
                    render();
                });
            });
        }
        
        render();
        return calendar;
    };

    // ==========================================
    // CARD
    // ==========================================
    RetroTheme.createCard = function(options = {}) {
        const { title = '', description = '', content = '', footer = '' } = options;
        
        const card = document.createElement('div');
        card.className = 'retro-card retro';
        
        let html = '';
        if (title || description) {
            html += `<div class="retro-card-header">
                ${title ? `<div class="retro-card-title">${title}</div>` : ''}
                ${description ? `<div class="retro-card-description">${description}</div>` : ''}
            </div>`;
        }
        if (content) {
            html += `<div class="retro-card-body">${content}</div>`;
        }
        if (footer) {
            html += `<div class="retro-card-footer">${footer}</div>`;
        }
        
        card.innerHTML = html;
        return card;
    };

    // ==========================================
    // CAROUSEL
    // ==========================================
    RetroTheme.createCarousel = function(slides = [], options = {}) {
        const { autoPlay = false, interval = 3000, showDots = true } = options;
        
        let currentSlide = 0;
        let timer = null;
        
        const carousel = document.createElement('div');
        carousel.className = 'retro-carousel retro';
        
        const track = document.createElement('div');
        track.className = 'retro-carousel-track';
        
        slides.forEach(slide => {
            const slideEl = document.createElement('div');
            slideEl.className = 'retro-carousel-slide';
            slideEl.innerHTML = slide;
            track.appendChild(slideEl);
        });
        
        carousel.appendChild(track);
        
        const prevBtn = document.createElement('button');
        prevBtn.className = 'retro-carousel-btn prev';
        prevBtn.textContent = '‹';
        carousel.appendChild(prevBtn);
        
        const nextBtn = document.createElement('button');
        nextBtn.className = 'retro-carousel-btn next';
        nextBtn.textContent = '›';
        carousel.appendChild(nextBtn);
        
        if (showDots) {
            const dots = document.createElement('div');
            dots.className = 'retro-carousel-dots';
            slides.forEach((_, i) => {
                const dot = document.createElement('button');
                dot.className = `retro-carousel-dot ${i === 0 ? 'active' : ''}`;
                dot.addEventListener('click', () => goTo(i));
                dots.appendChild(dot);
            });
            carousel.appendChild(dots);
        }
        
        function goTo(index) {
            currentSlide = ((index % slides.length) + slides.length) % slides.length;
            track.style.transform = `translateX(-${currentSlide * 100}%)`;
            if (showDots) {
                carousel.querySelectorAll('.retro-carousel-dot').forEach((d, i) => {
                    d.classList.toggle('active', i === currentSlide);
                });
            }
        }
        
        prevBtn.addEventListener('click', () => goTo(currentSlide - 1));
        nextBtn.addEventListener('click', () => goTo(currentSlide + 1));
        
        if (autoPlay) {
            timer = setInterval(() => goTo(currentSlide + 1), interval);
            carousel.addEventListener('mouseenter', () => clearInterval(timer));
            carousel.addEventListener('mouseleave', () => {
                timer = setInterval(() => goTo(currentSlide + 1), interval);
            });
        }
        
        return carousel;
    };

    // ==========================================
    // COLLAPSIBLE
    // ==========================================
    RetroTheme.createCollapsible = function(options = {}) {
        const { trigger = 'Click to expand', content = '', open = false } = options;
        
        const collapsible = document.createElement('div');
        collapsible.className = `retro-collapsible retro ${open ? 'open' : ''}`;
        
        collapsible.innerHTML = `
            <div class="retro-collapsible-trigger">${trigger}</div>
            <div class="retro-collapsible-content">${content}</div>
        `;
        
        collapsible.querySelector('.retro-collapsible-trigger').addEventListener('click', () => {
            collapsible.classList.toggle('open');
        });
        
        return collapsible;
    };

    // ==========================================
    // CONTEXT MENU
    // ==========================================
    RetroTheme.createContextMenu = function(items = []) {
        const menu = document.createElement('div');
        menu.className = 'retro-context-menu retro';
        menu.style.display = 'none';
        
        items.forEach(item => {
            if (item.separator) {
                const sep = document.createElement('div');
                sep.className = 'retro-context-menu-separator';
                menu.appendChild(sep);
            } else {
                const menuItem = document.createElement('div');
                menuItem.className = `retro-context-menu-item ${item.disabled ? 'disabled' : ''}`;
                menuItem.innerHTML = `
                    <span>${item.label}</span>
                    ${item.shortcut ? `<span class="retro-context-menu-shortcut">${item.shortcut}</span>` : ''}
                `;
                if (!item.disabled && item.onClick) {
                    menuItem.addEventListener('click', () => {
                        item.onClick();
                        menu.style.display = 'none';
                    });
                }
                menu.appendChild(menuItem);
            }
        });
        
        document.addEventListener('click', () => {
            menu.style.display = 'none';
        });
        
        menu.show = (x, y) => {
            menu.style.left = x + 'px';
            menu.style.top = y + 'px';
            menu.style.display = 'block';
        };
        
        return menu;
    };

    // ==========================================
    // DATA TABLE
    // ==========================================
    RetroTheme.createDataTable = function(options = {}) {
        const { 
            columns = [], 
            data = [], 
            sortable = true,
            selectable = false,
            pagination = false,
            pageSize = 10,
            onSelect = null
        } = options;
        
        let sortColumn = null;
        let sortDir = 'asc';
        let currentPage = 1;
        let selectedRows = new Set();
        
        const container = document.createElement('div');
        container.className = 'retro-table-container retro';
        
        const table = document.createElement('table');
        table.className = 'retro-table';
        
        function render() {
            let sortedData = [...data];
            if (sortColumn !== null) {
                sortedData.sort((a, b) => {
                    const aVal = a[columns[sortColumn].key];
                    const bVal = b[columns[sortColumn].key];
                    const cmp = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
                    return sortDir === 'asc' ? cmp : -cmp;
                });
            }
            
            const startIdx = pagination ? (currentPage - 1) * pageSize : 0;
            const pageData = pagination ? sortedData.slice(startIdx, startIdx + pageSize) : sortedData;
            
            table.innerHTML = `
                <thead>
                    <tr>
                        ${selectable ? '<th style="width:30px"><input type="checkbox" class="select-all"></th>' : ''}
                        ${columns.map((col, i) => `
                            <th class="${sortColumn === i ? `sorted ${sortDir}` : ''}" data-col="${i}">
                                ${col.label}
                            </th>
                        `).join('')}
                    </tr>
                </thead>
                <tbody>
                    ${pageData.map((row, rowIdx) => `
                        <tr data-idx="${startIdx + rowIdx}" class="${selectedRows.has(startIdx + rowIdx) ? 'selected' : ''}">
                            ${selectable ? `<td><input type="checkbox" ${selectedRows.has(startIdx + rowIdx) ? 'checked' : ''}></td>` : ''}
                            ${columns.map(col => `<td>${row[col.key] ?? ''}</td>`).join('')}
                        </tr>
                    `).join('')}
                </tbody>
            `;
            
            // Sort handlers
            if (sortable) {
                table.querySelectorAll('th[data-col]').forEach(th => {
                    th.addEventListener('click', () => {
                        const col = parseInt(th.dataset.col);
                        if (sortColumn === col) {
                            sortDir = sortDir === 'asc' ? 'desc' : 'asc';
                        } else {
                            sortColumn = col;
                            sortDir = 'asc';
                        }
                        render();
                    });
                });
            }
            
            // Selection handlers
            if (selectable) {
                table.querySelector('.select-all')?.addEventListener('change', (e) => {
                    if (e.target.checked) {
                        data.forEach((_, i) => selectedRows.add(i));
                    } else {
                        selectedRows.clear();
                    }
                    render();
                    if (onSelect) onSelect([...selectedRows]);
                });
                
                table.querySelectorAll('tbody input[type="checkbox"]').forEach(cb => {
                    cb.addEventListener('change', () => {
                        const idx = parseInt(cb.closest('tr').dataset.idx);
                        if (cb.checked) {
                            selectedRows.add(idx);
                        } else {
                            selectedRows.delete(idx);
                        }
                        render();
                        if (onSelect) onSelect([...selectedRows]);
                    });
                });
            }
        }
        
        render();
        container.appendChild(table);
        
        if (pagination && data.length > pageSize) {
            const totalPages = Math.ceil(data.length / pageSize);
            const paginationEl = document.createElement('div');
            paginationEl.className = 'retro-table-pagination';
            paginationEl.innerHTML = `
                <span>Showing ${(currentPage-1)*pageSize + 1}-${Math.min(currentPage*pageSize, data.length)} of ${data.length}</span>
                <div class="retro-pagination"></div>
            `;
            
            const pagBtns = paginationEl.querySelector('.retro-pagination');
            for (let i = 1; i <= totalPages; i++) {
                const btn = document.createElement('button');
                btn.className = `retro-pagination-btn ${i === currentPage ? 'active' : ''}`;
                btn.textContent = i;
                btn.addEventListener('click', () => {
                    currentPage = i;
                    render();
                    renderPagination();
                });
                pagBtns.appendChild(btn);
            }
            
            function renderPagination() {
                pagBtns.querySelectorAll('button').forEach((b, i) => {
                    b.classList.toggle('active', i + 1 === currentPage);
                });
                paginationEl.querySelector('span').textContent = 
                    `Showing ${(currentPage-1)*pageSize + 1}-${Math.min(currentPage*pageSize, data.length)} of ${data.length}`;
            }
            
            container.appendChild(paginationEl);
        }
        
        return container;
    };

    // ==========================================
    // DRAWER
    // ==========================================
    RetroTheme.createDrawer = function(options = {}) {
        const { 
            title = '', 
            content = '', 
            position = 'right',
            footer = '',
            onClose = null 
        } = options;
        
        const overlay = document.createElement('div');
        overlay.className = 'retro-drawer-overlay';
        
        const drawer = document.createElement('div');
        drawer.className = `retro-drawer ${position} retro`;
        
        drawer.innerHTML = `
            <div class="retro-drawer-header">
                <span class="retro-drawer-title">${title}</span>
                <button class="retro-drawer-close">×</button>
            </div>
            <div class="retro-drawer-body">${content}</div>
            ${footer ? `<div class="retro-drawer-footer">${footer}</div>` : ''}
        `;
        
        function close() {
            overlay.remove();
            if (onClose) onClose();
        }
        
        drawer.querySelector('.retro-drawer-close').addEventListener('click', close);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) close();
        });
        
        overlay.appendChild(drawer);
        return overlay;
    };

    // ==========================================
    // EMPTY STATE
    // ==========================================
    RetroTheme.createEmpty = function(options = {}) {
        const { 
            icon = '📭', 
            title = 'No data', 
            description = '',
            action = null 
        } = options;
        
        const empty = document.createElement('div');
        empty.className = 'retro-empty retro';
        
        empty.innerHTML = `
            <div class="retro-empty-icon">${icon}</div>
            <div class="retro-empty-title">${title}</div>
            ${description ? `<div class="retro-empty-description">${description}</div>` : ''}
        `;
        
        if (action) {
            const btn = RetroTheme.createButton(action.text, {
                variant: action.variant || 'primary',
                onClick: action.onClick
            });
            empty.appendChild(btn);
        }
        
        return empty;
    };

    // ==========================================
    // FIELD / FORM
    // ==========================================
    RetroTheme.createField = function(options = {}) {
        const { 
            label = '', 
            type = 'text',
            name = '',
            value = '',
            placeholder = '',
            required = false,
            hint = '',
            error = '',
            options: selectOptions = []
        } = options;
        
        const field = document.createElement('div');
        field.className = `retro-field retro ${error ? 'error' : ''}`;
        
        let inputHtml = '';
        switch(type) {
            case 'textarea':
                inputHtml = `<textarea class="retro-textarea" name="${name}" placeholder="${placeholder}" style="width:100%">${value}</textarea>`;
                break;
            case 'select':
                inputHtml = `<select class="retro-select" name="${name}" style="width:100%">
                    ${selectOptions.map(opt => `<option value="${opt.value}" ${opt.value === value ? 'selected' : ''}>${opt.label}</option>`).join('')}
                </select>`;
                break;
            default:
                inputHtml = `<input type="${type}" class="retro-input" name="${name}" value="${value}" placeholder="${placeholder}" style="width:100%">`;
        }
        
        field.innerHTML = `
            ${label ? `<label class="retro-label ${required ? 'required' : ''}">${label}</label>` : ''}
            ${inputHtml}
            ${hint && !error ? `<div class="retro-field-hint">${hint}</div>` : ''}
            ${error ? `<div class="retro-field-error">${error}</div>` : ''}
        `;
        
        return field;
    };

    // ==========================================
    // HOVER CARD
    // ==========================================
    RetroTheme.createHoverCard = function(trigger, content) {
        const hovercard = document.createElement('div');
        hovercard.className = 'retro-hovercard retro';
        
        const triggerEl = document.createElement('span');
        triggerEl.innerHTML = trigger;
        
        const contentEl = document.createElement('div');
        contentEl.className = 'retro-hovercard-content';
        contentEl.innerHTML = content;
        
        hovercard.appendChild(triggerEl);
        hovercard.appendChild(contentEl);
        
        return hovercard;
    };

    // ==========================================
    // INPUT OTP
    // ==========================================
    RetroTheme.createInputOTP = function(options = {}) {
        const { length = 6, separator = 3, onComplete = null } = options;
        
        const container = document.createElement('div');
        container.className = 'retro-input-otp retro';
        
        const inputs = [];
        
        for (let i = 0; i < length; i++) {
            if (separator && i > 0 && i % separator === 0) {
                const sep = document.createElement('span');
                sep.className = 'retro-input-otp-separator';
                sep.textContent = '—';
                container.appendChild(sep);
            }
            
            const input = document.createElement('input');
            input.type = 'text';
            input.maxLength = 1;
            input.className = 'retro-input-otp-slot';
            
            input.addEventListener('input', (e) => {
                if (e.target.value && inputs[i + 1]) {
                    inputs[i + 1].focus();
                }
                checkComplete();
            });
            
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Backspace' && !e.target.value && inputs[i - 1]) {
                    inputs[i - 1].focus();
                }
            });
            
            inputs.push(input);
            container.appendChild(input);
        }
        
        function checkComplete() {
            const value = inputs.map(i => i.value).join('');
            if (value.length === length && onComplete) {
                onComplete(value);
            }
        }
        
        container.getValue = () => inputs.map(i => i.value).join('');
        container.clear = () => inputs.forEach(i => { i.value = ''; });
        
        return container;
    };

    // ==========================================
    // KBD
    // ==========================================
    RetroTheme.createKbd = function(keys) {
        if (typeof keys === 'string') keys = [keys];
        
        const container = document.createElement('span');
        keys.forEach((key, i) => {
            if (i > 0) container.appendChild(document.createTextNode(' + '));
            const kbd = document.createElement('kbd');
            kbd.className = 'retro-kbd';
            kbd.textContent = key;
            container.appendChild(kbd);
        });
        
        return container;
    };

    // ==========================================
    // PAGINATION
    // ==========================================
    RetroTheme.createPagination = function(options = {}) {
        const { 
            total = 10, 
            current = 1, 
            siblings = 1,
            onChange = null 
        } = options;
        
        const pagination = document.createElement('div');
        pagination.className = 'retro-pagination retro';
        
        function render(page) {
            pagination.innerHTML = '';
            
            // Prev button
            const prev = document.createElement('button');
            prev.className = 'retro-pagination-btn';
            prev.textContent = '‹';
            prev.disabled = page === 1;
            prev.addEventListener('click', () => goTo(page - 1));
            pagination.appendChild(prev);
            
            // Page numbers
            const pages = [];
            for (let i = 1; i <= total; i++) {
                if (i === 1 || i === total || (i >= page - siblings && i <= page + siblings)) {
                    pages.push(i);
                } else if (pages[pages.length - 1] !== '...') {
                    pages.push('...');
                }
            }
            
            pages.forEach(p => {
                if (p === '...') {
                    const ellipsis = document.createElement('span');
                    ellipsis.className = 'retro-pagination-ellipsis';
                    ellipsis.textContent = '...';
                    pagination.appendChild(ellipsis);
                } else {
                    const btn = document.createElement('button');
                    btn.className = `retro-pagination-btn ${p === page ? 'active' : ''}`;
                    btn.textContent = p;
                    btn.addEventListener('click', () => goTo(p));
                    pagination.appendChild(btn);
                }
            });
            
            // Next button
            const next = document.createElement('button');
            next.className = 'retro-pagination-btn';
            next.textContent = '›';
            next.disabled = page === total;
            next.addEventListener('click', () => goTo(page + 1));
            pagination.appendChild(next);
        }
        
        function goTo(page) {
            render(page);
            if (onChange) onChange(page);
        }
        
        render(current);
        return pagination;
    };

    // ==========================================
    // POPOVER
    // ==========================================
    RetroTheme.createPopover = function(options = {}) {
        const { trigger = '', content = '', position = 'top' } = options;
        
        const popover = document.createElement('div');
        popover.className = 'retro-popover retro';
        
        const triggerEl = document.createElement('span');
        triggerEl.style.cursor = 'pointer';
        triggerEl.innerHTML = trigger;
        
        const contentEl = document.createElement('div');
        contentEl.className = `retro-popover-content ${position}`;
        contentEl.innerHTML = content;
        
        triggerEl.addEventListener('click', (e) => {
            e.stopPropagation();
            popover.classList.toggle('open');
        });
        
        document.addEventListener('click', () => {
            popover.classList.remove('open');
        });
        
        popover.appendChild(triggerEl);
        popover.appendChild(contentEl);
        
        return popover;
    };

    // ==========================================
    // SEPARATOR
    // ==========================================
    RetroTheme.createSeparator = function(options = {}) {
        const { vertical = false, decorative = false } = options;
        const sep = document.createElement('div');
        sep.className = `retro-separator ${vertical ? 'vertical' : ''} ${decorative ? 'decorative' : ''}`;
        return sep;
    };

    // ==========================================
    // SKELETON
    // ==========================================
    RetroTheme.createSkeleton = function(type = 'text', options = {}) {
        const { width, height, count = 1 } = options;
        
        const container = document.createDocumentFragment();
        
        for (let i = 0; i < count; i++) {
            const skeleton = document.createElement('div');
            skeleton.className = `retro-skeleton ${type}`;
            if (width) skeleton.style.width = width;
            if (height) skeleton.style.height = height;
            container.appendChild(skeleton);
        }
        
        return container;
    };

    // ==========================================
    // SLIDER
    // ==========================================
    RetroTheme.createSlider = function(options = {}) {
        const { min = 0, max = 100, value = 50, step = 1, onChange = null } = options;
        
        const slider = document.createElement('div');
        slider.className = 'retro-slider retro';
        
        slider.innerHTML = `
            <div class="retro-slider-track">
                <div class="retro-slider-fill" style="width: ${((value - min) / (max - min)) * 100}%"></div>
                <div class="retro-slider-thumb" style="left: ${((value - min) / (max - min)) * 100}%"></div>
            </div>
            <input type="range" min="${min}" max="${max}" value="${value}" step="${step}">
        `;
        
        const input = slider.querySelector('input');
        const fill = slider.querySelector('.retro-slider-fill');
        const thumb = slider.querySelector('.retro-slider-thumb');
        
        input.addEventListener('input', () => {
            const percent = ((input.value - min) / (max - min)) * 100;
            fill.style.width = percent + '%';
            thumb.style.left = percent + '%';
            if (onChange) onChange(Number(input.value));
        });
        
        slider.getValue = () => Number(input.value);
        slider.setValue = (v) => {
            input.value = v;
            input.dispatchEvent(new Event('input'));
        };
        
        return slider;
    };

    // ==========================================
    // SPINNER
    // ==========================================
    RetroTheme.createSpinner = function(options = {}) {
        const { size = '', type = 'circle' } = options;
        const spinner = document.createElement('div');
        spinner.className = `retro-spinner ${size} ${type}`;
        return spinner;
    };

    // ==========================================
    // SWITCH
    // ==========================================
    RetroTheme.createSwitch = function(options = {}) {
        const { checked = false, label = '', onChange = null } = options;
        
        const switchEl = document.createElement('label');
        switchEl.className = 'retro-switch retro';
        
        switchEl.innerHTML = `
            <input type="checkbox" ${checked ? 'checked' : ''}>
            <span class="retro-switch-track">
                <span class="retro-switch-thumb"></span>
            </span>
            ${label ? `<span>${label}</span>` : ''}
        `;
        
        const input = switchEl.querySelector('input');
        if (onChange) {
            input.addEventListener('change', () => onChange(input.checked));
        }
        
        switchEl.isChecked = () => input.checked;
        switchEl.setChecked = (v) => { input.checked = v; };
        
        return switchEl;
    };

    // ==========================================
    // TOAST
    // ==========================================
    RetroTheme.toast = (function() {
        let container = null;
        
        function getContainer() {
            if (!container) {
                container = document.createElement('div');
                container.className = 'retro-toast-container';
                document.body.appendChild(container);
            }
            return container;
        }
        
        return function(options = {}) {
            const { 
                title = '', 
                message = '', 
                variant = 'info',
                duration = 5000,
                position = 'bottom-right'
            } = options;
            
            const icons = { info: 'ℹ️', success: '✓', warning: '⚠️', danger: '✕' };
            
            const cont = getContainer();
            cont.className = `retro-toast-container ${position}`;
            
            const toast = document.createElement('div');
            toast.className = `retro-toast ${variant} retro`;
            toast.innerHTML = `
                <span class="retro-toast-icon">${icons[variant] || ''}</span>
                <div class="retro-toast-content">
                    ${title ? `<div class="retro-toast-title">${title}</div>` : ''}
                    <div class="retro-toast-message">${message}</div>
                </div>
                <button class="retro-toast-close">×</button>
            `;
            
            toast.querySelector('.retro-toast-close').addEventListener('click', () => {
                toast.remove();
            });
            
            cont.appendChild(toast);
            
            if (duration > 0) {
                setTimeout(() => toast.remove(), duration);
            }
            
            return toast;
        };
    })();

    // ==========================================
    // TOGGLE GROUP
    // ==========================================
    RetroTheme.createToggleGroup = function(items = [], options = {}) {
        const { multiple = false, value = [], onChange = null } = options;
        
        let selected = new Set(Array.isArray(value) ? value : [value]);
        
        const group = document.createElement('div');
        group.className = 'retro-toggle-group retro';
        
        items.forEach((item, index) => {
            const btn = document.createElement('button');
            btn.className = `retro-toggle-group-item ${selected.has(index) ? 'active' : ''}`;
            btn.innerHTML = item.icon ? `${item.icon} ${item.label || ''}` : item.label || item;
            
            btn.addEventListener('click', () => {
                if (multiple) {
                    if (selected.has(index)) {
                        selected.delete(index);
                    } else {
                        selected.add(index);
                    }
                } else {
                    selected.clear();
                    selected.add(index);
                }
                
                group.querySelectorAll('.retro-toggle-group-item').forEach((b, i) => {
                    b.classList.toggle('active', selected.has(i));
                });
                
                if (onChange) onChange([...selected]);
            });
            
            group.appendChild(btn);
        });
        
        return group;
    };

})();

