import os from "os";
import path from "path";
import fs from "fs";

type Config = {
  dbUrl: string;
  currentUserName: string;
};

export function setUser(user: string) {
  const content = readConfig();
  content.currentUserName = user;
  writeConfig(content);
}

export function readConfig(): Config {
    const file = getConfigFilePath();
    const fileContent = fs.readFileSync(file, "utf-8");
    const config = validateConfig(fileContent);
  return config;
}

function getConfigFilePath(): string {
  const homedir = os.homedir();
  const configFilePath = path.join(homedir, "/.gatorconfig.json");
  return configFilePath;
}

function writeConfig(cfg: Config): void {
  const rawConfig = {
    db_url: cfg.dbUrl,
    current_user_name: cfg.currentUserName,
  };
  const configStr = JSON.stringify(rawConfig);
  fs.writeFileSync(getConfigFilePath(), configStr);
}

function validateConfig(rawConfig: any): Config {
    const parsedConfig = JSON.parse(rawConfig);
  if (!parsedConfig.db_url || typeof parsedConfig.db_url !== "string") {
    throw new Error("a database url is required!");
  }
  if (!parsedConfig.current_user_name || typeof parsedConfig.current_user_name !== "string") {
    throw new Error("a current user name is required!");
  }
  const config = {
    dbUrl: parsedConfig.db_url,
    currentUserName: parsedConfig.current_user_name,
  };
  return config;
}
