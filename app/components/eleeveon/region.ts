export const COUNTRIES = {
  GH: ["Ghana", "en", "Africa/Accra"],
  NG: ["Nigeria", "en", "Africa/Lagos"],
  GM: ["The Gambia", "en", "Africa/Banjul"],
  SL: ["Sierra Leone", "en", "Africa/Freetown"],
  LR: ["Liberia", "en", "Africa/Monrovia"],
  BJ: ["Benin", "fr", "Africa/Porto-Novo"],
  TG: ["Togo", "fr", "Africa/Lome"],
  CI: ["Côte d’Ivoire", "fr", "Africa/Abidjan"],
  SN: ["Senegal", "fr", "Africa/Dakar"],
  BF: ["Burkina Faso", "fr", "Africa/Ouagadougou"],
  ML: ["Mali", "fr", "Africa/Bamako"],
  NE: ["Niger", "fr", "Africa/Niamey"],
  GN: ["Guinea", "fr", "Africa/Conakry"],
  GW: ["Guinea-Bissau", "pt", "Africa/Bissau"],
  CV: ["Cabo Verde", "pt", "Atlantic/Cape_Verde"],
  MR: ["Mauritania", "ar", "Africa/Nouakchott"],
} as const;
export type Country = keyof typeof COUNTRIES;
export const COUNTRY_CODES = Object.keys(COUNTRIES) as Country[];
export const LOCALES = {en:"English",fr:"Français",pt:"Português",ar:"العربية"} as const;
export type Locale = keyof typeof LOCALES;
export const LANGUAGES = Object.keys(LOCALES) as Locale[];
export const isCountry = (v:unknown):v is Country => typeof v==="string" && Object.prototype.hasOwnProperty.call(COUNTRIES,v);
export const isLocale = (v:unknown):v is Locale => typeof v==="string" && Object.prototype.hasOwnProperty.call(LOCALES,v);
export function suggestedCountry(languages:readonly string[], timezone:string):Country {
  for(const lang of languages){try{const region=new Intl.Locale(lang).region;if(isCountry(region))return region;}catch{}}
  return COUNTRY_CODES.find(code=>COUNTRIES[code][2]===timezone)??"GH";
}
export const preferredLocale = (country:Country):Locale => COUNTRIES[country][1];
export function countryName(country:Country,locale:Locale):string {
  try{return new Intl.DisplayNames([locale],{type:"region"}).of(country)||COUNTRIES[country][0];}
  catch{return COUNTRIES[country][0];}
}
