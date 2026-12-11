import site from "@/data/site.json";
import { formatPhone } from "./utils";

export const salesPhone = "tel:+48" + formatPhone(site.contact.topBarPhone);
export const directions = "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(site.contact.address.full);
