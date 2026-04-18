export enum EventStatus {
  DRAFT = 'Draft',
  PENDING = 'Pending Approval',
  PUBLISHED = 'Published',
  ONGOING = 'Ongoing',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled'
}

export interface IEvent {
  _id?: string;
  title: string;
  description: string;
  category: string;
  departmentIds: string[];
  venue: string;
  capacity: number;
  startDate: Date;
  endDate: Date;
  registrationDeadline: Date;
  coordinators: string[];
  tags: string[];
  status: EventStatus;
  isPaid: boolean;
  entryFee?: number;
  approvalHistory: any[];
  createdAt?: Date;
  updatedAt?: Date;
}
