import {
  Globe,
  Map,
  MapPin,
  Landmark,
  Building,
  LocateIcon,
} from "lucide-react";

export const navigationData = [
  {
    id: 1,
    icon: Globe,
    label: "Country",
    link: "/geograpy/countries",
  },
  {
    id: 2,
    icon: Map,
    label: "State",
    link: "/geograpy/states",
  },
  {
    id: 3,
    icon: Landmark,
    label: "District",
    link: "/geograpy/districts",
  },
  {
    id: 4,
    icon: Building,
    label: "Block",
    link: "/geograpy/blocks",
  },
  {
    id: 5,
    icon: MapPin,
    label: "City",
    link: "/geograpy/cities",
  },
  {
    id: 6,
    icon: LocateIcon,
    label: "Locality",
    link: "/geograpy/localities",
  },
];
