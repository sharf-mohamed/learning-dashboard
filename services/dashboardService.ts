type DashboardStats = {
  coursesCompleted: number;
  hoursLearned: string;
  currentStreak: string;
};

export type Notification = {
  id: number;
  title: string;
  description: string;
  time: string;
};

export async function getDashboardStats(): Promise<DashboardStats> {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users", {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch dashboard stats");
    }

    const users: { id: number }[] = await response.json();

    return {
      coursesCompleted: users.length,
      hoursLearned: `${users.length * 4}h`,
      currentStreak: "7",
    };
  } catch (error) {
    console.error("Dashboard stats error:", error);

    return {
      coursesCompleted: 12,
      hoursLearned: "48h",
      currentStreak: "7",
    };
  }
}

export async function getNotifications(): Promise<Notification[]> {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts?_limit=3",
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch notifications");
    }

    const posts: { id: number; title: string; body: string }[] =
      await response.json();

    return posts.map((post) => ({
      id: post.id,
      title: post.title,
      description: post.body,
      time: `${post.id} hours ago`,
    }));
  } catch (error) {
    console.error("Notifications error:", error);

    return [
      {
        id: 1,
        title: "Your React assignment has been submitted",
        description: "Great job! Your assignment is now under review.",
        time: "2 hours ago",
      },
      {
        id: 2,
        title: "New course material is available",
        description: "Check out the latest updates in your Next.js course.",
        time: "5 hours ago",
      },
      {
        id: 3,
        title: "Your weekly progress report is ready",
        description: "See how much you've improved this week.",
        time: "1 day ago",
      },
    ];
  }
}