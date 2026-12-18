// Only ungrouped input is accepted. Keep canonical values across language changes.
export function normal(value){
 return String(value).normalize('NFKC').trim().replace(/[٠-٩۰-۹๐-๙]/g,c=>String(c.charCodeAt(0)%16)).replace(/[٫,]/g,'.')
}
