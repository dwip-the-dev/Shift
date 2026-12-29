import * as TaskManager from "expo-task-manager";
import * as BackgroundFetch from "expo-background-fetch";
import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export const SHIFT_SYNC_TASK = "shift-background-sync";

TaskManager.defineTask(SHIFT_SYNC_TASK, async () => {
  try {
    // Placeholder for sync work: pull notifications, media state, battery.
    await Notifications.scheduleNotificationAsync({
      content: { title: "Shift", body: "Background sync complete" },
      trigger: null,
    });
    return BackgroundFetch.BackgroundFetchResult.NewData;
  } catch {
    return BackgroundFetch.BackgroundFetchResult.Failed;
  }
});

export async function registerBackgroundSync() {
  const status = await BackgroundFetch.getStatusAsync();
  if (status !== BackgroundFetch.BackgroundFetchStatus.Available) return;
  const isRegistered = await TaskManager.isTaskRegisteredAsync(SHIFT_SYNC_TASK);
  if (!isRegistered) {
    await BackgroundFetch.registerTaskAsync(SHIFT_SYNC_TASK, {
      minimumInterval: 15 * 60,
      stopOnTerminate: false,
      startOnBoot: true,
    });
  }
}
