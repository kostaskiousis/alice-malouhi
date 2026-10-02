-- =========================================================
-- ALICE MALOUHI
-- BOOKING DATABASE
-- =========================================================


create table if not exists public.bookings
(
    id uuid
        primary key
        default gen_random_uuid(),

    booking_reference text
        not null
        unique,

    created_at timestamptz
        not null
        default now(),

    student_name text
        not null,

    student_email text
        not null,

    student_phone text,

    contact_preference text
        not null
        default 'Email',

    language text
        not null,

    package_code text
        not null,

    package_name text
        not null,

    price_eur numeric(8, 2)
        not null,

    lesson_count smallint
        not null,

    lesson_duration_minutes smallint
        not null,

    level text
        not null,

    goal text
        not null,

    preferred_date date
        not null,

    preferred_time time
        not null,

    message text,

    privacy_accepted boolean
        not null
        default false,

    privacy_accepted_at timestamptz,

    status text
        not null
        default 'pending',


    constraint booking_reference_format
        check (
            booking_reference ~
            '^AM-[0-9]{8}-[A-Z0-9]{6}$'
        ),


    constraint student_name_length
        check (
            char_length(student_name)
            between 2 and 100
        ),


    constraint student_email_length
        check (
            char_length(student_email)
            between 5 and 254
        ),


    constraint student_phone_length
        check (
            student_phone is null
            or char_length(student_phone) <= 40
        ),


    constraint allowed_contact_preference
        check (
            contact_preference
            in (
                'Email',
                'Phone',
                'Either'
            )
        ),


    constraint allowed_language
        check (
            language
            in (
                'French',
                'Arabic'
            )
        ),


    constraint allowed_package
        check (
            package_code
            in (
                'intro',
                'single',
                'progress',
                'commit'
            )
        ),


    constraint package_consistency
        check (

            (
                package_code = 'intro'
                and package_name = 'Intro Session'
                and price_eur = 10
                and lesson_count = 1
                and lesson_duration_minutes = 30
            )

            or

            (
                package_code = 'single'
                and package_name = 'Single Lesson'
                and price_eur = 20
                and lesson_count = 1
                and lesson_duration_minutes = 60
            )

            or

            (
                package_code = 'progress'
                and package_name = 'Progress Package'
                and price_eur = 76
                and lesson_count = 4
                and lesson_duration_minutes = 60
            )

            or

            (
                package_code = 'commit'
                and package_name = 'Commit Package'
                and price_eur = 144
                and lesson_count = 8
                and lesson_duration_minutes = 60
            )

        ),


    constraint allowed_level
        check (
            level
            in (
                'Complete beginner',
                'Beginner',
                'Elementary',
                'Intermediate',
                'Advanced',
                'Not sure'
            )
        ),


    constraint allowed_goal
        check (
            goal
            in (
                'Conversation',
                'Work',
                'Studies',
                'Travel',
                'Personal interest',
                'Other'
            )
        ),


    constraint message_length
        check (
            message is null
            or char_length(message) <= 2000
        ),


    constraint allowed_status
        check (
            status
            in (
                'pending',
                'confirmed',
                'cancelled',
                'completed'
            )
        )

);


-- =========================================================
-- ROW LEVEL SECURITY
-- =========================================================

alter table public.bookings
enable row level security;


-- Remove every default client privilege first.

revoke all
on table public.bookings
from anon, authenticated;


-- Website visitors may ONLY submit a booking.

grant insert
on table public.bookings
to anon, authenticated;


-- =========================================================
-- INSERT POLICY
-- =========================================================

drop policy if exists
"Public can submit pending bookings"
on public.bookings;


create policy
"Public can submit pending bookings"

on public.bookings

for insert

to anon, authenticated

with check
(
    status = 'pending'
    and privacy_accepted = true
);


-- =========================================================
-- IMPORTANT
-- =========================================================

-- There is intentionally:
--
-- NO SELECT policy
-- NO UPDATE policy
-- NO DELETE policy
--
-- Public website visitors cannot retrieve,
-- edit or delete booking records.