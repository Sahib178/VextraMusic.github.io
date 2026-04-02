export interface Track {
  id: string;
  title: string;
  artist: string;
  genre: string;
  duration: number;
  uploadedAt: Date;
  uploadedBy: string;
  coverColor: string;
  fileUrl: string;
  fileName: string;
  fileSize: number;
  plays: number;
  likes: number;
  likedBy: string[];
}

export type Genre =
  | "All"
  | "Pop"
  | "Rock"
  | "Hip-Hop"
  | "Electronic"
  | "Jazz"
  | "Classical"
  | "R&B"
  | "Metal"
  | "Folk"
  | "Other";
