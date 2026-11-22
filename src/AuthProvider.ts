import type { Element } from 'solid-js';
import { createComponent } from 'solid-js';

import { AuthContext } from './auth-context.ts';
import { createAuthContextValue } from './auth-controller.ts';
import type { OidcAuthConfig } from './config.ts';

export interface AuthProviderProps {
  readonly config: OidcAuthConfig;
  readonly children?: Element;
}

export const AuthProvider = (props: AuthProviderProps): Element => {
  const auth = createAuthContextValue(() => props.config);
  return createComponent(AuthContext, {
    value: auth,
    get children() {
      return props.children;
    },
  });
};
