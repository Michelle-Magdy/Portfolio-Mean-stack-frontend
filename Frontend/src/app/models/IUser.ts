export interface IUser {
  name: string;
  email: string;
  phone: string;
  location: string;
  title: string;
  description: string;
  socialLinks: {
    github: string;
    linkedin: string;
  };
  image: string;
  aboutMe: string;
  _id: string;
}
