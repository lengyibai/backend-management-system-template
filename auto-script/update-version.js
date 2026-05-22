import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";

import dayjs from "dayjs";

/** 版本文件路径 */
const versionFilePath = resolve("public/json/version.json");
/** 版本目录路径 */
const versionDirectoryPath = dirname(versionFilePath);

/** @description 生成时间版本号 */
const getTimeVersion = () => dayjs().format("YY.MM.DD.HH.mm");

/** @description 创建默认版本对象 */
const createDefaultVersionObject = () => ({
  version: "",
});

/** @description 确保版本文件存在 */
const ensureVersionFile = () => {
  if (!existsSync(versionDirectoryPath)) {
    mkdirSync(versionDirectoryPath, { recursive: true });
  }

  if (!existsSync(versionFilePath)) {
    /** 默认版本对象 */
    const defaultVersionObject = createDefaultVersionObject();

    writeFileSync(versionFilePath, `${JSON.stringify(defaultVersionObject, null, 2)}\n`, "utf-8");
  }
};

/** @description 读取版本文件 */
const readVersionFile = () => {
  ensureVersionFile();

  /** 版本文件原始内容 */
  const versionContent = readFileSync(versionFilePath, "utf-8");
  /** 当前版本对象 */
  const versionObject = JSON.parse(versionContent);

  return versionObject;
};

/** @description 更新版本文件 */
const updateVersionFile = () => {
  /** 更新前版本对象 */
  const versionObject = readVersionFile();
  /** 更新前版本号 */
  const previousVersion = versionObject.version || "";
  /** 新版本号 */
  const nextVersion = getTimeVersion();

  versionObject.version = nextVersion;

  writeFileSync(versionFilePath, `${JSON.stringify(versionObject, null, 2)}\n`, "utf-8");

  console.log(`版本号已更新：${previousVersion} => ${nextVersion}`);
};

updateVersionFile();
