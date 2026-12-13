<x-layouts.public title="معالج تثبيت وتنصيب منظومة أُمّة الكشفية">
    <main class="max-w-5xl mx-auto px-4 py-10 space-y-6">
        <div class="card text-center space-y-2">
            <span class="badge accent mx-auto">التركيب النظيف بدون بيانات مصطنعة · §81</span>
            <h1 class="text-3xl font-extrabold">معالج تهيئة منظومة أُمّة الكشفية</h1>
            <p class="text-sm text-[var(--muted)]">مثبّت الاستضافة و cPanel: يفحص متطلبات الخادم وصلاحيات الملفات، يختبر ويهيّئ قاعدة البيانات، يبني الجداول الكاملة تلقائياً، وينشئ حساب المدير الفائق.</p>
        </div>

        @if($errors->any())
            <div class="card border-red-400/60 bg-red-50/90" role="alert">
                <strong class="block text-sm text-red-700 mb-1">يرجى مراجعة الأخطاء التالية:</strong>
                <ul class="list-disc ps-5 text-xs text-red-700 space-y-0.5">
                    @foreach($errors->all() as $error)
                        <li>{{ $error }}</li>
                    @endforeach
                </ul>
            </div>
        @endif

        {{-- Step 1: Server Requirements, Extensions & File Permissions Check --}}
        <section class="card space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <h2 class="text-lg font-bold">1) فحص متطلبات السيرفر وصلاحيات المجلدات</h2>
                    <p class="text-xs text-[var(--muted)]">تحقق تلقائي قبل الكتابة في `.env` وبناء جداول قاعدة البيانات.</p>
                </div>
                <span class="status {{ $preflight['all_required_passed'] ? 'on' : 'late' }}">
                    {{ $preflight['all_required_passed'] ? 'الخادم جاهز للتثبيت ✓' : 'توجد نواقص تتطلب تصحيحاً ✕' }}
                </span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div class="pcard space-y-2">
                    <div class="flex items-center justify-between">
                        <strong>{{ $preflight['php']['label'] }}</strong>
                        <span class="status {{ $preflight['php']['passed'] ? 'on' : 'late' }}">{{ $preflight['php']['current'] }}</span>
                    </div>
                    <span class="text-[var(--muted)] block">المطلوب: {{ $preflight['php']['required'] }}</span>
                    <div class="pt-2 border-t border-black/10 space-y-1.5">
                        @foreach($preflight['advisories'] as $adv)
                            <div class="flex items-center justify-between gap-1">
                                <span>{{ $adv['label'] }}</span>
                                <span class="badge {{ $adv['passed'] ? 'accent' : '' }}">{{ $adv['status'] }}</span>
                            </div>
                        @endforeach
                    </div>
                </div>

                <div class="pcard space-y-1.5">
                    <strong class="block mb-1">إضافات PHP المطلوبة والموصى بها</strong>
                    <div class="grid grid-cols-2 gap-1.5">
                        @foreach($preflight['extensions'] as $ext)
                            <div class="flex items-center justify-between bg-white/60 rounded-lg px-2 py-1">
                                <span class="mono-id">{{ $ext['name'] }}</span>
                                <span class="{{ $ext['passed'] ? 'text-emerald-700 font-bold' : ($ext['required'] ? 'text-red-700 font-bold' : 'text-amber-700') }}">
                                    {{ $ext['passed'] ? '✓' : '✕' }}
                                </span>
                            </div>
                        @endforeach
                    </div>
                </div>

                <div class="pcard space-y-1.5">
                    <strong class="block mb-1">صلاحيات الكتابة (Permissions)</strong>
                    <div class="space-y-1">
                        @foreach($preflight['directories'] as $dir)
                            <div class="flex items-center justify-between gap-2 bg-white/60 rounded-lg px-2 py-1">
                                <span class="mono-id truncate" dir="ltr">{{ $dir['path'] }}</span>
                                <span class="status {{ $dir['passed'] ? 'on' : 'late' }}">{{ $dir['passed'] ? 'قابل للكتابة' : 'مقفل' }}</span>
                            </div>
                        @endforeach
                    </div>
                </div>
            </div>
        </section>

        <form method="POST" action="{{ route('setup.store') }}" class="bento" id="cpanel-installer-form">
            @csrf
            <input type="hidden" name="configure_database" value="1">

            {{-- Step 2: Database Credentials & Live Test --}}
            <div class="card s12 space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <h2 class="text-lg font-bold">2) إعدادات قاعدة البيانات وبناء الجداول (cPanel Database)</h2>
                        <p class="text-xs text-[var(--muted)]">أدخل بيانات قاعدة البيانات التي أنشأتها من `MySQL Databases` في cPanel وسيُحفظ الاتصال في `.env` وتُبنى كامل الجداول تلقائياً.</p>
                    </div>
                    <button type="button" id="setup-test-db-btn" class="btn glass sm">🔌 اختبار الاتصال قبل التثبيت</button>
                </div>

                <div id="setup-db-status" hidden class="p-3 rounded-2xl text-xs font-bold border"></div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div class="field">
                        <label class="block font-bold mb-1">رابط الموقع الكامل (APP_URL)</label>
                        <input type="url" name="app_url" value="{{ old('app_url', $defaults['app_url']) }}" dir="ltr" required>
                    </div>
                    <div class="field">
                        <label class="block font-bold mb-1">نوع قاعدة البيانات</label>
                        <select name="db_connection" id="setup-db-driver">
                            <option value="mysql" {{ old('db_connection', $defaults['db_connection']) === 'mysql' ? 'selected' : '' }}>MySQL / MariaDB (استضافة cPanel)</option>
                            <option value="sqlite" {{ old('db_connection', $defaults['db_connection']) === 'sqlite' ? 'selected' : '' }}>SQLite (ملف محلي)</option>
                        </select>
                    </div>
                    <div class="field" data-mysql-field>
                        <label class="block font-bold mb-1">اسم قاعدة البيانات (DB_DATABASE)</label>
                        <input type="text" name="db_database" value="{{ old('db_database', $defaults['db_database']) }}" placeholder="مثال: cpaneluser_scout" dir="ltr">
                    </div>

                    <div class="field" data-mysql-only>
                        <label class="block font-bold mb-1">الخادم (DB_HOST)</label>
                        <input type="text" name="db_host" value="{{ old('db_host', $defaults['db_host']) }}" placeholder="127.0.0.1" dir="ltr">
                    </div>
                    <div class="field" data-mysql-only>
                        <label class="block font-bold mb-1">المنفذ (DB_PORT)</label>
                        <input type="text" name="db_port" value="{{ old('db_port', $defaults['db_port']) }}" placeholder="3306" dir="ltr">
                    </div>
                    <div class="field" data-mysql-only>
                        <label class="block font-bold mb-1">اسم مستخدم قاعدة البيانات (DB_USERNAME)</label>
                        <input type="text" name="db_username" value="{{ old('db_username', $defaults['db_username']) }}" placeholder="مثال: cpaneluser_dbuser" dir="ltr">
                    </div>
                    <div class="field md:col-span-3" data-mysql-only>
                        <label class="block font-bold mb-1">كلمة مرور قاعدة البيانات (DB_PASSWORD)</label>
                        <input type="password" name="db_password" placeholder="كلمة مرور مستخدم قاعدة البيانات (اتركه فارغاً إن لم توجد)" dir="ltr" autocomplete="new-password">
                    </div>
                </div>
            </div>

            {{-- Step 3: Group Identity & Admin Accounts --}}
            <div class="card s6 space-y-4">
                <h2 class="text-lg font-bold">3) هوية المجموعة والإقليم</h2>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">اسم المجموعة بالعربية</label>
                    <input type="text" name="group_name_ar" value="{{ old('group_name_ar', 'مجموعة أُمّة الكشفية') }}" required>
                </div>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">الاسم الإنجليزي / البديل</label>
                    <input type="text" name="group_name_alt" value="{{ old('group_name_alt', 'UMMAH Scout Group') }}">
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div class="field">
                        <label class="block text-xs font-bold mb-1">البريد الرسمي للتواصل</label>
                        <input type="email" name="contact_email" value="{{ old('contact_email') }}">
                    </div>
                    <div class="field">
                        <label class="block text-xs font-bold mb-1">الهاتف / واتساب المجموعة</label>
                        <input type="text" name="contact_phone" value="{{ old('contact_phone') }}" dir="ltr">
                    </div>
                </div>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">المنطقة الزمنية</label>
                    <input type="text" name="timezone" value="{{ old('timezone', 'Africa/Cairo') }}" dir="ltr" required>
                </div>
            </div>

            <div class="card s6 space-y-4">
                <h2 class="text-lg font-bold">4) حساب المدير الفائق وقائد المجموعة</h2>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">اسم المدير الفائق</label>
                    <input type="text" name="super_admin_name" value="{{ old('super_admin_name') }}" required>
                </div>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">البريد الإلكتروني للمدير الفائق</label>
                    <input type="email" name="super_admin_email" value="{{ old('super_admin_email') }}" dir="ltr" required>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div class="field">
                        <label class="block text-xs font-bold mb-1">كلمة المرور (8 أحرف على الأقل)</label>
                        <input type="password" name="super_admin_password" required>
                    </div>
                    <div class="field">
                        <label class="block text-xs font-bold mb-1">تأكيد كلمة المرور</label>
                        <input type="password" name="super_admin_password_confirmation" required>
                    </div>
                </div>

                <hr class="border-black/10">
                <p class="text-xs text-[var(--muted)]">اختياري: إنشاء حساب قائد المجموعة مباشرة:</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div class="field">
                        <label class="block text-xs font-bold mb-1">اسم قائد المجموعة</label>
                        <input type="text" name="group_leader_name" value="{{ old('group_leader_name') }}">
                    </div>
                    <div class="field">
                        <label class="block text-xs font-bold mb-1">بريد قائد المجموعة</label>
                        <input type="email" name="group_leader_email" value="{{ old('group_leader_email') }}" dir="ltr">
                    </div>
                </div>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">كلمة مرور قائد المجموعة</label>
                    <input type="password" name="group_leader_password">
                </div>
            </div>

            <div class="card s12 space-y-4">
                <h2 class="text-lg font-bold">5) باقة التشغيل المبدئية والقوالب المرجعية (§78)</h2>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                    @foreach($profiles as $key => $profile)
                        <label class="p-4 rounded-2xl bg-white/65 border border-[var(--line)] cursor-pointer flex items-start gap-3">
                            <input type="radio" name="operating_profile" value="{{ $key }}" {{ old('operating_profile', 'full_suite') === $key ? 'checked' : '' }} class="mt-1">
                            <div>
                                <strong class="block text-sm">{{ $profile['name_ar'] }}</strong>
                                <span class="text-xs text-[var(--muted)]">{{ $profile['description_ar'] }}</span>
                            </div>
                        </label>
                    @endforeach
                </div>

                <label class="flex items-center gap-3 p-4 rounded-2xl bg-white/60 border border-[var(--line)] cursor-pointer">
                    <input type="checkbox" name="apply_optional_templates" value="1" {{ old('apply_optional_templates', '1') ? 'checked' : '' }}>
                    <span class="text-sm font-semibold">
                        تطبيق القوالب المرجعية الاختيارية (المراحل الافتراضية، الجوانب التربوية، مقرات تجريبية قابلة للتعديل، وقواعد الأتمتة — دون أي أعضاء وهميين)
                    </span>
                </label>

                <button type="submit" class="btn accent lg w-full" {{ $preflight['all_required_passed'] ? '' : 'disabled' }}>
                    🚀 فحص، بناء الجداول كاملةً، وإنشاء حساب المدير الفائق الآن
                </button>
            </div>
        </form>
    </main>

    <script>
        (function () {
            const driverSelect = document.getElementById('setup-db-driver');
            const mysqlOnly = document.querySelectorAll('[data-mysql-only]');
            const testBtn = document.getElementById('setup-test-db-btn');
            const statusBox = document.getElementById('setup-db-status');
            const form = document.getElementById('cpanel-installer-form');

            const syncDriverFields = () => {
                const isSqlite = driverSelect && driverSelect.value === 'sqlite';
                mysqlOnly.forEach((el) => {
                    el.hidden = isSqlite;
                });
            };

            driverSelect?.addEventListener('change', syncDriverFields);
            syncDriverFields();

            testBtn?.addEventListener('click', async () => {
                if (!form || !statusBox) return;
                statusBox.hidden = false;
                statusBox.textContent = 'جارٍ فحص الاتصال بقاعدة البيانات...';
                statusBox.className = 'p-3 rounded-2xl text-xs font-bold border bg-white/80 text-[var(--ink)] border-black/15';

                const data = new FormData(form);
                try {
                    const res = await fetch("{{ route('setup.test-db') }}", {
                        method: 'POST',
                        headers: {
                            'Accept': 'application/json',
                            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || '',
                        },
                        body: data,
                    });
                    const json = await res.json();
                    statusBox.textContent = json.message || 'اكتمل الفحص.';
                    statusBox.className = 'p-3 rounded-2xl text-xs font-bold border ' + (json.ok
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : 'bg-red-50 text-red-700 border-red-300');
                } catch {
                    statusBox.textContent = 'تعذر إرسال طلب الفحص إلى الخادم.';
                    statusBox.className = 'p-3 rounded-2xl text-xs font-bold border bg-red-50 text-red-700 border-red-300';
                }
            });
        })();
    </script>
</x-layouts.public>
