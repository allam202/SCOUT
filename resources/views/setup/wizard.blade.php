<x-layouts.public title="تهيئة النظام الكشفي">
    <main class="max-w-4xl mx-auto px-4 py-10 space-y-6">
        <div class="card text-center space-y-2">
            <span class="badge accent mx-auto">التركيب النظيف بدون بيانات مصطنعة · §81</span>
            <h1 class="text-3xl font-extrabold">معالج تهيئة منظومة أُمّة الكشفية</h1>
            <p class="text-sm text-[var(--muted)]">أدخل إعدادات المجموعة وحساب المدير الفائق، واختر باقة التشغيل والمراحل الاختيارية للانطلاق النظيف.</p>
        </div>

        @if($errors->any())
            <div class="card border-red-400/50 bg-red-50/80" role="alert">
                <strong class="block text-sm text-red-700 mb-1">يرجى تصحيح الحقول التالية:</strong>
                <ul class="list-disc ps-5 text-xs text-red-700">
                    @foreach($errors->all() as $error)
                        <li>{{ $error }}</li>
                    @endforeach
                </ul>
            </div>
        @endif

        <form method="POST" action="{{ route('setup.store') }}" class="bento">
            @csrf

            <div class="card s6 space-y-4">
                <h2 class="text-lg font-bold">1) هوية المجموعة والإقليم</h2>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">اسم المجموعة بالعربية</label>
                    <input type="text" name="group_name_ar" value="{{ old('group_name_ar', 'مجموعة أُمّة الكشفية') }}" required>
                </div>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">الاسم الإنجليزي / البديل</label>
                    <input type="text" name="group_name_alt" value="{{ old('group_name_alt', 'UMMAH Scout Group') }}">
                </div>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">البريد الرسمي للتواصل</label>
                    <input type="email" name="contact_email" value="{{ old('contact_email') }}">
                </div>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">المنطقة الزمنية</label>
                    <input type="text" name="timezone" value="{{ old('timezone', 'Africa/Cairo') }}" required>
                </div>
            </div>

            <div class="card s6 space-y-4">
                <h2 class="text-lg font-bold">2) حساب المدير الفائق وقائد المجموعة</h2>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">اسم المدير الفائق</label>
                    <input type="text" name="super_admin_name" value="{{ old('super_admin_name') }}" required>
                </div>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">البريد الإلكتروني للمدير الفائق</label>
                    <input type="email" name="super_admin_email" value="{{ old('super_admin_email') }}" required>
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
                        <input type="email" name="group_leader_email" value="{{ old('group_leader_email') }}">
                    </div>
                </div>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">كلمة مرور قائد المجموعة</label>
                    <input type="password" name="group_leader_password">
                </div>
            </div>

            <div class="card s12 space-y-4">
                <h2 class="text-lg font-bold">3) باقة التشغيل المبدئية والقوالب المرجعية (§78)</h2>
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

                <button type="submit" class="btn accent lg w-full">إتمام التهيئة وبدء تشغيل المنظومة</button>
            </div>
        </form>
    </main>
</x-layouts.public>
