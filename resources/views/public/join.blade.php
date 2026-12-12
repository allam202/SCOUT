<x-layouts.public title="طلب انضمام كشفي">
    <x-glass.hero :groupName="$group?->name_ar ?? 'مجموعة أُمّة الكشفية'" />

    <main class="max-w-3xl mx-auto px-4 py-10 space-y-6">
        <div class="card space-y-2">
            <span class="badge accent">بوابة الالتحاق الإلكتروني · M01</span>
            <h1 class="text-2xl font-extrabold">تقديم طلب انضمام إلى {{ $group?->name_ar ?? 'مجموعة أُمّة الكشفية' }}</h1>
            <p class="text-sm text-[var(--muted)]">تتم مراجعة جميع الطلبات واعتماد التنسيب وفحص التكرار من إدارة المجموعة قبل فتح أي حساب.</p>
        </div>

        @if($errors->any())
            <div class="card border-red-400/50 bg-red-50/80 text-sm text-red-700">{{ $errors->first() }}</div>
        @endif

        <form method="POST" action="{{ route('public.join.store') }}" class="card space-y-4">
            @csrf
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="field">
                    <label class="block text-xs font-bold mb-1">الاسم الكامل للمتقدم</label>
                    <input type="text" name="applicant_name" value="{{ old('applicant_name') }}" required>
                </div>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">رقم الهاتف</label>
                    <input type="text" name="phone" value="{{ old('phone') }}" required>
                </div>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">تاريخ الميلاد</label>
                    <input type="date" name="birth_date" value="{{ old('birth_date') }}">
                </div>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">الجنس</label>
                    <select name="gender">
                        <option value="male">ذكر</option>
                        <option value="female">أنثى</option>
                        <option value="unspecified">غير محدد</option>
                    </select>
                </div>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">المرحلة العمرية المرغوبة</label>
                    <select name="assigned_stage_id">
                        <option value="">تحددها الإدارة حسب السن</option>
                        @foreach($stages as $stage)
                            <option value="{{ $stage->id }}">{{ $stage->name_ar }}</option>
                        @endforeach
                    </select>
                </div>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">البريد الإلكتروني (اختياري)</label>
                    <input type="email" name="email" value="{{ old('email') }}">
                </div>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">اسم ولي الأمر (للقُصّر)</label>
                    <input type="text" name="guardian_name" value="{{ old('guardian_name') }}">
                </div>
                <div class="field">
                    <label class="block text-xs font-bold mb-1">هاتف ولي الأمر</label>
                    <input type="text" name="guardian_phone" value="{{ old('guardian_phone') }}">
                </div>
            </div>

            <div class="field">
                <label class="block text-xs font-bold mb-1">خبرات سابقة أو ملاحظات</label>
                <textarea name="previous_experience" rows="3">{{ old('previous_experience') }}</textarea>
            </div>

            <button type="submit" class="btn accent lg w-full">إرسال طلب الانضمام للمراجعة</button>
        </form>

        <x-glass.footer />
    </main>
</x-layouts.public>
