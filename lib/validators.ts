export const isValidUsername = (u: string) => /^[A-Za-z0-9_]{3,30}$/.test(u);
export const isImageFile = (file: File) => /image\/(jpeg|png)/.test(file.type) && file.size <= 2*1024*1024;
