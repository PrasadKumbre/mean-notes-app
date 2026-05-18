export interface Note {
    _id?: string;
    title: string;
    description: string;
    category: string;
    isPinned: boolean;
    createdAt?: Date;

}