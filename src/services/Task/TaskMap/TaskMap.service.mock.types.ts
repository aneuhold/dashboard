export type AddTaskInfo = {
  title: string;
  startDate?: Date;
  dueDate?: Date;
  sharedWith?: MockTaskSharedWith;
  description?: MockTaskDescription;
  assignedTo?: MockTaskAssignment;
  tags?: string[];
  subtasks?: AddTaskInfo[];
  completed?: boolean;
};

export type AddTasksInfo = {
  numTasks: number;
  includeStartDates?: boolean;
  includeStartDatesInFuture?: boolean;
  includeDueDates?: boolean;
  /**
   * If set to true, it will make half of the due dates overdue.
   */
  includeOverDueDates?: boolean;
  sharedWith?: MockTaskSharedWith;
  assignedTo?: MockTaskAssignment;
  tags?: string[];
  descriptions?: MockTaskDescription;
  subtasks?: MockTaskSubTasks;
};

/**
 * Represents the different ways a task can be shared with others in the mock.
 */
export enum MockTaskSharedWith {
  none,
  withMe,
  withMultiplePeople,
  withSinglePerson
}

export enum MockTaskAssignment {
  none,
  toMe,
  toOther
}

export enum MockTaskDescription {
  none,
  short,
  long
}

export enum MockTaskSubTasks {
  none,
  someCompleted,
  someIncomplete,
  someCompleteAndIncomplete,
  someAssignedToMeAndComplete,
  someAssignedToMeAndIncomplete,
  allVariations
}
