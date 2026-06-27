
export interface VideoAPI {
  id: number;
  width: number;
  height: number;
  name: string;
  image: string;
  duration: number;
  user: {
    name: string;
  };
  video_files: {
    id:number,
    width:string,
    height:string,
    link: string;
    quality: string;
  }[];
}
