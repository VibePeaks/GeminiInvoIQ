declare namespace NodeJS {
  interface ProcessEnv {
    __app_id: string;
    __firebase_config: string;
    __initial_auth_token?: string;
  }
}
