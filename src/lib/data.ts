// Central place that re-exports all JSON-backed content.
// Swap any of these for a real API/CMS later without touching components.
import profile from "@/data/profile.json";
import projects from "@/data/projects.json";
import skills from "@/data/skills.json";
import education from "@/data/education.json";
import experience from "@/data/experience.json";
import achievements from "@/data/achievements.json";
import certificates from "@/data/certificates.json";
import hackathons from "@/data/hackathons.json";
import blogs from "@/data/blogs.json";
import gallery from "@/data/gallery.json";
import socials from "@/data/socials.json";
import timeline from "@/data/timeline.json";

export type Profile = typeof profile;
export type Project = (typeof projects)[number];
export type EducationItem = (typeof education)[number];
export type Achievement = (typeof achievements)[number];
export type TimelineItem = (typeof timeline)[number];
export type Socials = typeof socials;

export const getProfile = () => profile;
export const getProjects = () => projects;
export const getSkills = () => skills;
export const getEducation = () => education;
export const getExperience = () => experience;
export const getAchievements = () => achievements;
export const getCertificates = () => certificates;
export const getHackathons = () => hackathons;
export const getBlogs = () => blogs;
export const getGallery = () => gallery;
export const getSocials = () => socials;
export const getTimeline = () => timeline;
