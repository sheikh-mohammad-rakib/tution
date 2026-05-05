type TeacherRecord = {
  _id: string;
  name: string;
  gender: string;
  currentArea: string;
  fullAddress: string;
  academicYear: string;
  mastersDept: string;
  mastersUniversity: string;
  honorsDept: string;
  honorsUniversity: string;
  hscGroup: string;
  hscResult: string;
  sscGroup: string;
  sscResult: string;
  experience: string;
  favoriteSubject: string;
  premiumCode: string;
  uniCode: string;
  isBiodataShow?: boolean;
  isResultShow?: boolean;
};

const API_URL =
  "https://tuition-seba-backend-1.onrender.com/api/regTeacher/public-teachers";

async function getTeachers() {
  const response = await fetch(API_URL, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to load teachers: ${response.status}`);
  }

  return (await response.json()) as TeacherRecord[];
}

function normalizeText(value: string | undefined | null, fallback = "Not available") {
  return value && value.trim().length > 0 ? value : fallback;
}

function getVisibilityLabel(isVisible?: boolean) {
  return isVisible ? "Published" : "Draft";
}

function getVisibilityBadgeClass(isVisible?: boolean) {
  return isVisible ? "badge-success" : "badge-ghost";
}

function getTeacherCountLabel(count: number) {
  return count === 1 ? "1 profile" : `${count} profiles`;
}



export default async function Home() {
  let fetchError: string | null = null;
  let teachers: TeacherRecord[] = [];

  try {
    teachers = (await getTeachers()).filter(
      (teacher) => teacher.gender.toLowerCase() === "female",
    );
  } catch (error) {
    fetchError = error instanceof Error ? error.message : "Failed to load teacher records.";
    teachers = [];
  }

  const totalProfiles = teachers.length;
  const uniqueAreas = new Set(teachers.map((teacher) => teacher.currentArea).filter(Boolean)).size;
  const visibleProfiles = teachers.filter((teacher) => teacher.isBiodataShow).length;
  const resultVisibleProfiles = teachers.filter((teacher) => teacher.isResultShow).length;

  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-5rem] top-[-5rem] h-72 w-72 rounded-full bg-sky-300/25 blur-3xl" />
        <div className="absolute right-[-4rem] top-24 h-80 w-80 rounded-full bg-indigo-300/25 blur-3xl" />
        <div className="absolute bottom-[-6rem] left-1/3 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
      </div>

      <section className="relative mx-auto w-full max-w-7xl space-y-8">
        <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-4">
              <span className="badge badge-lg badge-primary/10 badge-outline gap-2 border-blue-200 text-blue-700">
                Public teachers
              </span>
              <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight text-slate-800 sm:text-5xl">
                  Tuition board for public teacher profiles
                </h1>
                <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                  A clean, dashboard-style view of the public teacher records returned by the API, filtered to female profiles and arranged for fast browsing.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
                <span className="badge badge-soft badge-info">Filtered: female teachers</span>
                <span className="badge badge-soft badge-success">Responsive card grid</span>
                <span className="badge badge-soft badge-warning">Light blue to indigo background</span>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:max-w-xl lg:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">Profiles</div>
                <div className="mt-2 text-3xl font-bold text-slate-800">{totalProfiles}</div>
                <div className="mt-1 text-xs text-slate-500">{getTeacherCountLabel(totalProfiles)}</div>
              </div>
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">Visible</div>
                <div className="mt-2 text-3xl font-bold text-slate-800">{visibleProfiles}</div>
                <div className="mt-1 text-xs text-slate-500">Biodata shown</div>
              </div>
              <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-4 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">Areas</div>
                <div className="mt-2 text-3xl font-bold text-slate-800">{uniqueAreas}</div>
                <div className="mt-1 text-xs text-slate-500">Unique locations</div>
              </div>
              <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600">Results</div>
                <div className="mt-2 text-3xl font-bold text-slate-800">{resultVisibleProfiles}</div>
                <div className="mt-1 text-xs text-slate-500">Result shown</div>
              </div>
            </div>
          </div>
        </div>

        {fetchError ? (
          <div className="rounded-[2rem] border border-red-200 bg-white p-8 shadow-sm">
            <div className="mx-auto max-w-xl space-y-4 text-center">
              <div className="badge badge-error badge-soft">Load failed</div>
              <h2 className="text-2xl font-bold text-slate-800">Could not load teacher profiles</h2>
              <p className="text-slate-600">{fetchError}</p>
              <p className="text-sm text-slate-500">Check the API endpoint and retry once the service is available.</p>
            </div>
          </div>
        ) : null}

        {!fetchError && teachers.length === 0 ? (
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <div className="mx-auto max-w-xl space-y-4 text-center">
              <div className="badge badge-info badge-soft">Empty state</div>
              <h2 className="text-2xl font-bold text-slate-800">No teacher profiles matched the current filter</h2>
              <p className="text-slate-600">The API loaded successfully, but there are no female public profiles to display right now.</p>
            </div>
          </div>
        ) : null}

        {!fetchError && teachers.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {teachers.map((teacher) => {
              const published = Boolean(teacher.isBiodataShow);

              return (
                <article
                  key={teacher._id}
                  className="card overflow-hidden border border-gray-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="card-body gap-0 p-0">
                    <div className="flex items-start justify-between gap-4 border-b border-gray-200 px-5 py-4">
                      <div className="space-y-1">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Teacher code</p>
                        <h2 className="text-2xl font-bold text-blue-700">#{normalizeText(teacher.premiumCode)}</h2>
                        <p className="text-sm text-slate-500">{normalizeText(teacher.name)}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2 text-right">
                        <span className={`badge badge-sm ${getVisibilityBadgeClass(published)}`}>{getVisibilityLabel(published)}</span>
                        <span className="badge badge-soft badge-secondary badge-sm">Female profile</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 divide-y divide-gray-200 md:grid-cols-2 md:divide-y-0 md:divide-x">
                      <div className="bg-blue-50 p-4">
                        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Class</div>
                        <div className="mt-2 text-sm font-bold text-slate-800">{normalizeText(teacher.academicYear)}</div>
                        <div className="mt-1 text-xs text-slate-500">Academic year or target class</div>
                      </div>
                      <div className="bg-purple-50 p-4">
                        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Student</div>
                        <div className="mt-2 text-sm font-bold text-slate-800">{normalizeText(teacher.gender)}</div>
                        <div className="mt-1 text-xs text-slate-500">Profile gender detail</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 divide-y divide-gray-200 md:grid-cols-2 md:divide-y-0 md:divide-x">
                      <div className="bg-indigo-50 p-4">
                        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Medium</div>
                        <div className="mt-2 text-sm font-bold text-slate-800">{normalizeText(teacher.hscGroup)}</div>
                        <div className="mt-1 text-xs text-slate-500">Higher secondary group</div>
                      </div>
                      <div className="bg-pink-50 p-4">
                        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Institute</div>
                        <div className="mt-2 text-sm font-bold text-slate-800">{normalizeText(teacher.honorsUniversity)}</div>
                        <div className="mt-1 text-xs text-slate-500">Honors university</div>
                      </div>
                    </div>

                    <div className="bg-yellow-50 p-4">
                      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Subject</div>
                      <div className="mt-2 text-sm font-bold text-slate-800">{normalizeText(teacher.favoriteSubject)}</div>
                      <div className="mt-1 text-xs text-slate-500">Primary teaching interest</div>
                    </div>

                    <div className="border-t border-gray-200 p-5">
                      <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Teacher requirements</div>
                      <div className="grid gap-3 text-sm sm:grid-cols-2">
                        <div className="rounded-xl bg-blue-50 p-3">
                          <div className="text-xs font-medium text-slate-500">Wanted</div>
                          <div className="mt-1 font-semibold text-slate-800">{normalizeText(teacher.gender)}</div>
                        </div>
                        <div className="rounded-xl bg-purple-50 p-3">
                          <div className="text-xs font-medium text-slate-500">Experience</div>
                          <div className="mt-1 font-semibold text-slate-800">{normalizeText(teacher.experience)}</div>
                        </div>
                        <div className="rounded-xl bg-gray-50 p-3 sm:col-span-2">
                          <div className="text-xs font-medium text-slate-500">Education</div>
                          <div className="mt-1 font-semibold text-slate-800">
                            {normalizeText(teacher.mastersDept)} at {normalizeText(teacher.mastersUniversity)}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 divide-y divide-gray-200 md:grid-cols-2 md:divide-y-0 md:divide-x">
                      <div className="bg-green-50 p-4">
                        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Time</div>
                        <div className="mt-2 text-sm font-bold text-slate-800">Negotiable</div>
                        <div className="mt-1 text-xs text-slate-500">Flexible tuition schedule</div>
                      </div>
                      <div className="bg-emerald-50 p-4">
                        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Days/week</div>
                        <div className="mt-2 text-sm font-bold text-slate-800">Flexible</div>
                        <div className="mt-1 text-xs text-slate-500">Available on demand</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 divide-y divide-gray-200 md:grid-cols-2 md:divide-y-0 md:divide-x">
                      <div className="bg-orange-100 p-4 md:col-span-2">
                        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Location</div>
                        <div className="mt-2 text-sm font-bold text-slate-800">{normalizeText(teacher.currentArea)}</div>
                        <div className="mt-1 text-sm text-slate-600">{normalizeText(teacher.fullAddress)}</div>
                      </div>
                    </div>

                    <div className="border-t border-gray-200 bg-slate-50 px-5 py-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-2">
                          <span className="badge badge-outline badge-primary">{normalizeText(teacher.uniCode)}</span>
                          <span className="badge badge-outline badge-secondary">{normalizeText(teacher.honorsDept)}</span>
                          <span className="badge badge-outline badge-accent">{normalizeText(teacher.sscGroup)}</span>
                        </div>
                        <div className="text-xs text-slate-500">Result: {normalizeText(teacher.hscResult)}</div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : null}
      </section>
    </main>
  );
}
