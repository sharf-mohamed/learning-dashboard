import ProgressCard from "../../../components/ProgressCard";
import NotificationItem from "../../../components/NotificationItem";
import LearningChart from "../../../components/LearningChart";
import {
  getDashboardStats,
  getNotifications,
  Notification,
} from "../../../services/dashboardService";

export default async function DashboardPage() {
  const stats = await getDashboardStats();
  const notifications: Notification[] = await getNotifications();

  return (
    <div>
      <section className="page-title">
        <h1>Learning Dashboard</h1>
        <p>
          Track your learning progress, review updates, and manage your profile.
        </p>
      </section>

      <section>
        <h2 className="section-title">Progress Overview</h2>

        <div className="cards-grid">
          <ProgressCard
            number={stats.coursesCompleted.toString()}
            label="Courses Completed"
            subText="↑ 20% from last month"
          />
          <ProgressCard
            number={stats.hoursLearned}
            label="Hours Learned"
            subText="↑ 16% from last month"
          />
          <ProgressCard
            number={stats.currentStreak}
            label="Current Streak"
            subText="↑ 14% from last month"
          />
        </div>
      </section>
<LearningChart />
      <section>
        <h2 className="section-title">Recent Notifications</h2>

        <div className="notifications-wrapper">
          {notifications.map((item: Notification) => (
            <NotificationItem
              key={item.id}
              title={item.title}
              description={item.description}
              time={item.time}
            />
          ))}
        </div>
      </section>
    </div>
    
  );
}