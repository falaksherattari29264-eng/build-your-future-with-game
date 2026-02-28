import { DayOfWeek, TournamentMode } from "@/backend.d";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useSchedule } from "@/hooks/useQueries";
import {
  Calendar,
  Clock,
  MapPin,
  Trophy,
  UserCircle,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

const DAY_ORDER: DayOfWeek[] = [
  DayOfWeek.monday,
  DayOfWeek.tuesday,
  DayOfWeek.wednesday,
  DayOfWeek.thursday,
  DayOfWeek.friday,
  DayOfWeek.saturday,
  DayOfWeek.sunday,
];

const DAY_LABELS: Record<DayOfWeek, string> = {
  [DayOfWeek.monday]: "Monday",
  [DayOfWeek.tuesday]: "Tuesday",
  [DayOfWeek.wednesday]: "Wednesday",
  [DayOfWeek.thursday]: "Thursday",
  [DayOfWeek.friday]: "Friday",
  [DayOfWeek.saturday]: "Saturday",
  [DayOfWeek.sunday]: "Sunday",
};

const DAY_SHORT: Record<DayOfWeek, string> = {
  [DayOfWeek.monday]: "MON",
  [DayOfWeek.tuesday]: "TUE",
  [DayOfWeek.wednesday]: "WED",
  [DayOfWeek.thursday]: "THU",
  [DayOfWeek.friday]: "FRI",
  [DayOfWeek.saturday]: "SAT",
  [DayOfWeek.sunday]: "SUN",
};

const MODE_STYLES: Record<
  TournamentMode,
  {
    color: string;
    bg: string;
    border: string;
    icon: typeof UserCircle;
    label: string;
  }
> = {
  [TournamentMode.solo]: {
    color: "text-gaming-blue",
    bg: "bg-gaming-blue/10",
    border: "border-gaming-blue/30",
    icon: UserCircle,
    label: "Solo",
  },
  [TournamentMode.duo]: {
    color: "text-gaming-purple",
    bg: "bg-gaming-purple/10",
    border: "border-gaming-purple/30",
    icon: Users,
    label: "Duo",
  },
  [TournamentMode.squad]: {
    color: "text-gaming-orange",
    bg: "bg-gaming-orange/10",
    border: "border-gaming-orange/30",
    icon: Users,
    label: "Squad",
  },
};

function ScheduleSkeleton() {
  return (
    <div className="space-y-4">
      {["ss1", "ss2", "ss3", "ss4"].map((id) => (
        <Skeleton
          key={id}
          className="h-24 w-full bg-gaming-dark-3 rounded-lg"
        />
      ))}
    </div>
  );
}

export function ScheduleSection() {
  const { data: schedule, isLoading } = useSchedule();

  const today = new Date()
    .toLocaleDateString("en-US", { weekday: "long" })
    .toLowerCase() as DayOfWeek;

  return (
    <section id="schedule" className="py-20 relative bg-gaming-dark-2/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-sm bg-gaming-amber/10 border-l-2 border-gaming-amber">
            <Calendar className="w-3.5 h-3.5 text-gaming-amber flex-shrink-0" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-gaming-amber">
              Weekly Schedule
            </span>
          </div>
          <h2 className="section-title text-foreground mb-2">
            Tournament{" "}
            <span
              className="text-gaming-amber"
              style={{
                textShadow:
                  "0 0 20px oklch(0.78 0.16 60 / 0.5), 0 0 40px oklch(0.78 0.16 60 / 0.2)",
              }}
            >
              Schedule
            </span>
          </h2>
          <div
            className="section-accent-line"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.78 0.16 60), transparent)",
            }}
          />
          <p className="text-foreground/50 max-w-md mx-auto mt-4 text-sm">
            Weekly Free Fire Headshot Zone tournaments. Choose your battle time
            and mode.
          </p>
        </motion.div>

        {isLoading ? (
          <ScheduleSkeleton />
        ) : !schedule || schedule.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-40" />
            <h3 className="font-display font-black uppercase text-xl text-muted-foreground mb-2">
              No Schedule Set
            </h3>
            <p className="text-muted-foreground/60 text-sm">
              Tournament schedule will be announced soon. Stay tuned!
            </p>
          </motion.div>
        ) : (
          <div className="space-y-3">
            {DAY_ORDER.filter((day) =>
              schedule.some((entry) => entry.dayOfWeek === day),
            ).map((day, dayIdx) => {
              const entries = schedule.filter((e) => e.dayOfWeek === day);
              const isToday = day === today;

              return (
                <motion.div
                  key={day}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: dayIdx * 0.05 }}
                >
                  {/* Day header */}
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className={`text-xs font-display font-black uppercase px-3 py-1.5 rounded ${
                        isToday
                          ? "bg-primary text-primary-foreground"
                          : "bg-gaming-dark-3 text-muted-foreground border border-border"
                      }`}
                    >
                      {DAY_SHORT[day]}
                    </div>
                    <span
                      className={`text-sm font-bold ${isToday ? "text-primary" : "text-muted-foreground"}`}
                    >
                      {DAY_LABELS[day]}
                      {isToday && (
                        <span className="ml-2 text-xs font-normal bg-primary/20 text-primary px-2 py-0.5 rounded-full">
                          Today
                        </span>
                      )}
                    </span>
                    <div className="flex-1 h-px bg-border" />
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 pl-0 sm:pl-14">
                    {entries.map((entry) => {
                      const modeStyle = MODE_STYLES[entry.tournamentMode];
                      const ModeIcon = modeStyle.icon;
                      return (
                        <Card
                          key={`${day}-${entry.tournamentMode}-${entry.timeOfDay}`}
                          className={`card-elevated card-hover border ${
                            isToday ? "border-primary/25" : modeStyle.border
                          }`}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-3">
                              <Badge
                                className={`${modeStyle.bg} ${modeStyle.color} ${modeStyle.border} gap-1 text-xs`}
                              >
                                <ModeIcon className="w-3 h-3" />
                                {modeStyle.label}
                              </Badge>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="w-3 h-3" />
                                {entry.timeOfDay}
                              </div>
                            </div>
                            <div className="space-y-1.5">
                              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <MapPin className="w-3 h-3" />
                                <span>{entry.mapName}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1.5 text-xs">
                                  <Trophy className="w-3 h-3 text-gaming-amber" />
                                  <span className="text-gaming-amber font-bold">
                                    RM {entry.prizePool.toString()}
                                  </span>
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  {entry.maxSlots.toString()} slots
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
