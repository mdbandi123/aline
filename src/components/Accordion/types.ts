import type { PropsWithChildren } from 'react';
import type { PressableProps } from 'react-native';

export type AccordionContextType = {
  isOpen: boolean;
  toggleContentVisiblity: () => void;
};

export type AccordionProps = PropsWithChildren & {
  defaultState: 'open' | 'closed';
};

export type AccordionHeaderProps = PressableProps & {
  isOpenedOnPress: boolean;
};
