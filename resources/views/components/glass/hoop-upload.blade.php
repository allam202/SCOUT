@props(['name' => 'file', 'label' => 'اسحب الملف أو اضغط للاختيار', 'accept' => '.pdf,.jpg,.jpeg,.png,.webp,.csv,.xlsx'])

<div data-hoop-upload class="basketball-upload-card space-y-3">
    <div class="flex items-center justify-between gap-3">
        <div>
            <div class="text-sm font-bold">{{ $label }}</div>
            <div class="text-xs text-[var(--muted)]" data-hoop-filename>لم يتم اختيار ملف بعد</div>
        </div>
        <svg width="46" height="40" viewBox="0 0 60 52" aria-hidden="true" class="text-[var(--accent)]">
            <rect x="6" y="4" width="48" height="26" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>
            <ellipse cx="30" cy="30" rx="14" ry="4" fill="none" stroke="#e06332" stroke-width="3"/>
            <path d="M18 30 L22 48 L38 48 L42 30" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3 3"/>
        </svg>
    </div>

    <div class="w-full h-1.5 rounded-full bg-black/10 overflow-hidden">
        <div class="progress-fill" style="width: 0%;"></div>
    </div>

    <label class="btn glass sm cursor-pointer">
        <span>اختيار ملف للرفع</span>
        <input type="file" name="{{ $name }}" accept="{{ $accept }}" class="sr-only">
    </label>
</div>
