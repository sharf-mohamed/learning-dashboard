export type UserData = {
  name: string;
  email: string;
};

const defaultUser: UserData = {
  name: "Mohamed Ahmed",
  email: "mohamed@example.com",
};

export function getStoredUser(): UserData {
  if (typeof window === "undefined") {
    return defaultUser;
  }

  const savedUser = localStorage.getItem("userData");

  if (!savedUser) {
    return defaultUser;
  }

  try {
    return JSON.parse(savedUser);
  } catch {
    return defaultUser;
  }
}

export function saveUser(user: UserData) {
  if (typeof window === "undefined") return;
  localStorage.setItem("userData", JSON.stringify(user));
}

export function getDefaultUser(): UserData {
  return defaultUser;
}