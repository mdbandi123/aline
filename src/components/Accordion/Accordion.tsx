import { createContext, useContext, useState } from 'react';
import type { ViewProps, PressableProps } from 'react-native';
import { Pressable, View } from 'react-native';
import type {
  AccordionContextType,
  AccordionProps,
  AccordionHeaderProps,
} from './types';

const AccordionContext = createContext<AccordionContextType | undefined>(
  undefined
);

export const useAccordionContext = () => {
  const context = useContext(AccordionContext);

  if (context === undefined) {
    throw new Error(
      'useAccordionContext needs to be wrapped within Accordion provider'
    );
  }

  return context;
};

export const Accordion = ({
  defaultState = 'open',
  children,
}: AccordionProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(
    defaultState === 'open' ? true : false
  );

  const toggleContentVisiblity = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <AccordionContext.Provider value={{ isOpen, toggleContentVisiblity }}>
      {children}
    </AccordionContext.Provider>
  );
};

const Header = ({
  children,
  onPress,
  isOpenedOnPress = true,
  ...rest
}: AccordionHeaderProps) => {
  const { toggleContentVisiblity } = useAccordionContext();

  const handleHeaderPress: PressableProps['onPress'] = (event) => {
    if (isOpenedOnPress) {
      toggleContentVisiblity();
    }

    onPress?.(event);
  };

  return (
    <Pressable {...rest} onPress={handleHeaderPress}>
      {children}
    </Pressable>
  );
};

const Content = ({ children, ...rest }: ViewProps) => {
  return <View {...rest}>{children}</View>;
};

Accordion.Header = Header;
Accordion.Content = Content;
