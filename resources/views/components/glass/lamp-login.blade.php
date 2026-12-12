@props(['groupName' => 'مجموعة أُمّة الكشفية', 'startLit' => true])

@php
    $bokehOrbs = [
        ['x' => 10, 'y' => 14, 's' => 120, 't' => 19, 'd' => -3, 'k' => 'soft'],
        ['x' => 78, 'y' => 7, 's' => 190, 't' => 23, 'd' => -8, 'k' => 'ring'],
        ['x' => 90, 'y' => 60, 's' => 92, 't' => 17, 'd' => -5, 'k' => 'soft'],
        ['x' => 16, 'y' => 74, 's' => 230, 't' => 27, 'd' => -12, 'k' => 'haze'],
        ['x' => 54, 'y' => 90, 's' => 74, 't' => 15, 'd' => -2, 'k' => 'ring'],
        ['x' => 64, 'y' => 32, 's' => 160, 't' => 21, 'd' => -10, 'k' => 'haze'],
        ['x' => 36, 'y' => 46, 's' => 118, 't' => 25, 'd' => -6, 'k' => 'soft'],
        ['x' => 96, 'y' => 24, 's' => 62, 't' => 13, 'd' => -4, 'k' => 'ring'],
        ['x' => 70, 'y' => 74, 's' => 136, 't' => 24, 'd' => -14, 'k' => 'soft'],
    ];

    $legs = [
        ['x' => 150, 'y' => 382, 'len' => 194.02, 'ang' => -0.886, 'back' => true],
        ['x' => 145, 'y' => 378, 'len' => 227.88, 'ang' => 16.050, 'back' => false],
        ['x' => 155, 'y' => 378, 'len' => 227.88, 'ang' => -16.050, 'back' => false],
    ];
@endphp

<main id="lamp-login-stage" class="lamp-v5 stage {{ $startLit ? 'lit' : 'dark' }}" data-tone="tungsten">
    <div class="room" aria-hidden="true">
        <div class="wall"></div>
        <div class="slats"></div>
        <div class="floor"></div>
        <div class="vignette"></div>
    </div>

    <canvas class="fireflies" aria-hidden="true"></canvas>

    <header class="topbar">
        <p class="brand">UMMAH <span>{{ $groupName }}</span></p>
        <div class="controls">
            <fieldset class="tones">
                <legend class="sr-only">لون الإضاءة</legend>
                @foreach(['tungsten' => 'دافئ (Tungsten)', 'ember' => 'جمري (Ember)', 'frost' => 'جليدي (Frost)'] as $toneId => $toneLabel)
                    <label class="tone tone-{{ $toneId }}" title="{{ $toneLabel }}">
                        <input type="radio" name="tone" value="{{ $toneId }}" {{ $toneId === 'tungsten' ? 'checked' : '' }}>
                        <span class="dot" aria-hidden="true"></span>
                        <span class="sr-only">{{ $toneLabel }}</span>
                    </label>
                @endforeach
            </fieldset>

            <button type="button" class="chip" data-lamp-toggle title="تبديل إضاءة المصباح" aria-label="تبديل إضاءة المصباح">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M9 18h6M10 21h4M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>
                </svg>
            </button>

            <button type="button" class="chip sound" data-lamp-sound aria-pressed="true" aria-label="تبديل صوت المفتاح" title="الصوت">
                <svg data-sound-on viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4Z"/>
                    <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/>
                </svg>
                <svg data-sound-off hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4Z"/>
                    <path d="m16 9.5 5 5M21 9.5l-5 5"/>
                </svg>
            </button>
        </div>
    </header>

    <div class="lamp-col">
        <div class="lamp">
            <div class="light" aria-hidden="true">
                <div class="wash"></div>
                <div class="up-glow"></div>
                <div class="halo"></div>
                <div class="cone"><canvas class="dust" aria-hidden="true"></canvas></div>
                <div class="pool"></div>
            </div>
            <div class="shadow" aria-hidden="true"></div>

            <svg class="lamp-svg" viewBox="0 0 300 620" role="img" aria-label="مصباح استوديو ثلاثي القوائم بمظلة مطوية وسلسلة سحب">
                <defs>
                    <linearGradient id="fabricGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0" stop-color="var(--shade-edge)"/>
                        <stop offset="0.24" stop-color="var(--shade-mid)"/>
                        <stop offset="0.5" stop-color="var(--shade-top)"/>
                        <stop offset="0.8" stop-color="var(--shade-mid)"/>
                        <stop offset="1" stop-color="var(--shade-edge)"/>
                    </linearGradient>
                    <radialGradient id="fabricGlow" cx="0.5" cy="0.68" r="0.62">
                        <stop offset="0" stop-color="rgb(var(--lux-1))" stop-opacity="0.6"/>
                        <stop offset="0.46" stop-color="rgb(var(--lux-2))" stop-opacity="0.24"/>
                        <stop offset="1" stop-color="rgb(var(--lux-2))" stop-opacity="0"/>
                    </radialGradient>
                    <radialGradient id="innerGrad" cx="0.5" cy="0.18" r="0.9">
                        <stop offset="0" stop-color="var(--inner-hot)"/>
                        <stop offset="0.5" stop-color="var(--inner-mid)"/>
                        <stop offset="1" stop-color="var(--inner-edge)"/>
                    </radialGradient>
                    <linearGradient id="woodGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0" stop-color="var(--wood-lo)"/>
                        <stop offset="0.3" stop-color="var(--wood-hi)"/>
                        <stop offset="0.64" stop-color="var(--wood)"/>
                        <stop offset="1" stop-color="var(--wood-lo)"/>
                    </linearGradient>
                    <linearGradient id="brassGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0" stop-color="color-mix(in srgb, var(--brass) 30%, #000)"/>
                        <stop offset="0.34" stop-color="var(--brass)"/>
                        <stop offset="0.7" stop-color="color-mix(in srgb, var(--brass) 52%, #000)"/>
                        <stop offset="1" stop-color="color-mix(in srgb, var(--brass) 24%, #000)"/>
                    </linearGradient>
                    <radialGradient id="glassGrad" cx="0.5" cy="0.78" r="0.7">
                        <stop offset="0" stop-color="var(--glass-hot)"/>
                        <stop offset="0.55" stop-color="var(--glass-mid)"/>
                        <stop offset="1" stop-color="var(--glass-edge)"/>
                    </radialGradient>
                    <linearGradient id="cableFade" gradientUnits="userSpaceOnUse" x1="150" y1="0" x2="-40" y2="0">
                        <stop offset="0" stop-color="#0c0c10"/>
                        <stop offset="0.5" stop-color="#0c0c10" stop-opacity="0.8"/>
                        <stop offset="1" stop-color="#0c0c10" stop-opacity="0"/>
                    </linearGradient>
                    <linearGradient id="knobGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0" stop-color="color-mix(in srgb, var(--brass) 28%, #000)"/>
                        <stop offset="0.32" stop-color="var(--brass)"/>
                        <stop offset="0.62" stop-color="color-mix(in srgb, var(--brass) 62%, #000)"/>
                        <stop offset="1" stop-color="color-mix(in srgb, var(--brass) 21%, #000)"/>
                    </linearGradient>
                    <linearGradient id="pullWood" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0" stop-color="var(--wood-lo)"/>
                        <stop offset="0.3" stop-color="var(--wood-hi)"/>
                        <stop offset="0.66" stop-color="var(--wood)"/>
                        <stop offset="1" stop-color="var(--wood-lo)"/>
                    </linearGradient>
                    <clipPath id="mouthClip">
                        <path id="mouthClipPath" d=""/>
                    </clipPath>
                    <filter id="filamentGlow" x="-200%" y="-200%" width="500%" height="500%">
                        <feGaussianBlur stdDeviation="3.2" result="b"/>
                        <feMerge>
                            <feMergeNode in="b"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>

                <g class="fixture">
                    <ellipse cx="150" cy="596" rx="96" ry="9" fill="#000" opacity="0.3"/>
                    <ellipse cx="82" cy="598.5" rx="15" ry="3.2" fill="#000" opacity="0.6"/>
                    <ellipse cx="218" cy="598.5" rx="15" ry="3.2" fill="#000" opacity="0.6"/>
                    <ellipse cx="153" cy="577" rx="11" ry="2.4" fill="#000" opacity="0.5"/>

                    @foreach($legs as $index => $leg)
                        @php
                            $L = $leg['len'];
                            $s = $L - 20;
                            $rs = 5 - ($s / $L) * 1.7;
                            $ra = 3.3;
                        @endphp
                        @if($index === 1)
                            <path class="cable" d="M153 576 C152 589 136 598 106 602 C70 606 20 606 -40 607"/>
                        @endif
                        <g transform="translate({{ $leg['x'] }} {{ $leg['y'] }}) rotate({{ $leg['ang'] }})">
                            <path d="M-5 0 L5 0 L{{ number_format($rs, 2) }} {{ number_format($s, 2) }} L{{ number_format(-$rs, 2) }} {{ number_format($s, 2) }} Z" fill="url(#woodGrad)"/>
                            <path class="leg-grain" d="M0.9 18 L0.5 {{ number_format($L * 0.52, 1) }} M-1.5 {{ number_format($L * 0.3, 1) }} L-1.1 {{ number_format($s - 8, 1) }}"/>
                            <path class="leg-sheen" d="M-3.2 8 L-2.3 {{ number_format($s - 3, 1) }}"/>
                            <path d="M{{ number_format(-$rs - 0.6, 2) }} {{ number_format($s, 2) }} L{{ number_format($rs + 0.6, 2) }} {{ number_format($s, 2) }} L{{ number_format($ra + 0.5, 2) }} {{ number_format($L, 2) }} L{{ number_format(-$ra - 0.5, 2) }} {{ number_format($L, 2) }} Z" fill="url(#brassGrad)"/>
                            <path class="groove" d="M{{ number_format(-$rs - 0.6, 2) }} {{ number_format($s + 0.7, 2) }} L{{ number_format($rs + 0.6, 2) }} {{ number_format($s + 0.7, 2) }}"/>
                            <ellipse cx="0" cy="{{ number_format($L + 0.8, 2) }}" rx="{{ number_format($ra + 1, 2) }}" ry="1.2" fill="#040405"/>
                            @if($leg['back'])
                                <path d="M-5 0 L5 0 L{{ number_format($ra + 0.5, 2) }} {{ number_format($L, 2) }} L{{ number_format(-$ra - 0.5, 2) }} {{ number_format($L, 2) }} Z" fill="#000" opacity="0.4"/>
                            @endif
                        </g>
                    @endforeach

                    {{-- Brass Hub & Collar --}}
                    <rect x="140.5" y="356" width="19" height="28" rx="3.5" fill="url(#brassGrad)"/>
                    <path class="groove" d="M141 363.5 H159 M141 376.5 H159"/>
                    <path class="metal-sheen" d="M144.6 358 V382"/>
                    <rect x="159" y="367.6" width="6.4" height="3.4" fill="url(#brassGrad)"/>
                    <circle cx="168.6" cy="369.3" r="3.9" fill="url(#brassGrad)"/>
                    <circle cx="167.3" cy="368" r="1.1" fill="#fff6e2" opacity="0.3"/>

                    {{-- Harp & Finial --}}
                    <path class="harp" d="M134 106 C134 83 141 73.5 150 73.5 C159 73.5 166 83 166 106"/>
                    <rect x="148.6" y="65" width="2.8" height="9" fill="url(#brassGrad)"/>
                    <circle cx="150" cy="61" r="5.2" fill="url(#brassGrad)"/>
                    <circle cx="148.2" cy="59.2" r="1.5" fill="#fff6e2" opacity="0.35"/>

                    {{-- Inner Shade & Glowing Filament --}}
                    <path class="mouth-fill" d="" fill="url(#innerGrad)"/>
                    <g clip-path="url(#mouthClip)">
                        <path class="inner-folds" d=""/>
                        <circle cx="150" cy="171" r="17" fill="url(#glassGrad)"/>
                        <ellipse class="filament" cx="150" cy="184" rx="9" ry="4" fill="rgb(var(--lux-1))" filter="url(#filamentGlow)"/>
                    </g>
                    <path class="mouth-rim" d=""/>

                    {{-- Stem & Switch Socket --}}
                    <rect x="147.3" y="201" width="5.4" height="157" fill="url(#brassGrad)"/>
                    <path class="metal-sheen" d="M148.8 204 V355"/>
                    <path d="M140.5 187.5 H159.5 L158 199.5 Q150 205 142 199.5 Z" fill="url(#brassGrad)"/>
                    <path class="groove" d="M141 192 H159"/>
                    <rect x="157.5" y="193.4" width="12" height="5.2" rx="2" fill="url(#brassGrad)"/>

                    {{-- Pleated Fabric Shade --}}
                    <path class="shade" d="" fill="url(#fabricGrad)"/>
                    <path class="pleat-shadows" d=""/>
                    <path class="shade-bloom" d="" fill="url(#fabricGlow)"/>
                    <path class="pleat-ridges" d=""/>
                    <path class="pleat-valleys" d=""/>
                    <path class="shade-binding shade-binding-top" d=""/>
                    <path class="shade-binding shade-binding-bot" d=""/>
                    <path class="shade-rim" d=""/>
                    <path class="shade-lip" d=""/>
                    <path class="moon-edge" d=""/>
                </g>

                {{-- Verlet Physics Pull Chain & Walnut Knob --}}
                <g class="cord">
                    <path class="chain-link" fill="none"/>
                    <path class="chain-bead" fill="none"/>
                    <path class="chain-glint" fill="none"/>
                    <g class="cord-knob">
                        <circle cx="0" cy="1.2" r="1.8" fill="url(#knobGrad)"/>
                        <path d="M-2.4 2.4 L2.4 2.4 L4.4 8.4 L-4.4 8.4 Z" fill="url(#knobGrad)"/>
                        <path d="M-4.4 8.2 C-6.7 13 -6.5 21.6 -3 26 C-1.5 28 1.5 28 3 26 C6.5 21.6 6.7 13 4.4 8.2 Z" fill="url(#pullWood)"/>
                        <path d="M-4.5 8.6 H4.5" stroke="rgba(0, 0, 0, 0.45)" stroke-width="0.8"/>
                        <ellipse cx="-2.2" cy="14.6" rx="1.1" ry="3.9" fill="#fff6e2" opacity="0.26"/>
                        <circle class="cord-grip" cx="0" cy="14" r="21" fill="transparent"/>
                    </g>
                    <path class="cord-hit" fill="none" stroke="transparent" stroke-width="30" stroke-linecap="round" role="button" tabindex="0" aria-label="اسحب السلسلة لتشغيل أو إطفاء المصباح" aria-pressed="{{ $startLit ? 'true' : 'false' }}"/>
                </g>
            </svg>

            <p class="hint" aria-hidden="true">
                <span class="hint-arrow"></span>
                <span class="hint-text">{{ $startLit ? 'اسحب للإطفاء' : 'اسحب السلسلة للإضاءة' }}</span>
            </p>
        </div>
    </div>

    <div class="login-col">
        <div class="bokeh" aria-hidden="true">
            @foreach($bokehOrbs as $orb)
                <span class="orb orb-{{ $orb['k'] }}" style="--x: {{ $orb['x'] }}%; --y: {{ $orb['y'] }}%; --s: {{ $orb['s'] }}px; --t: {{ $orb['t'] }}s; --d: {{ $orb['d'] }}s;"></span>
            @endforeach
        </div>

        <div class="panel-slot {{ $startLit ? 'lit' : '' }}">
            <section class="glass" aria-label="تسجيل الدخول">
                <span class="glass-caustic" aria-hidden="true"></span>
                <span class="glass-sheen" aria-hidden="true"></span>
                <span class="glass-grain" aria-hidden="true"></span>
                <span class="glass-sweep" aria-hidden="true"></span>
                <span class="glass-edge" aria-hidden="true"></span>
                <div class="glass-body">
                    {{ $slot }}
                </div>
            </section>
        </div>
    </div>

    <div class="grain" aria-hidden="true"></div>
</main>
