import React from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import PlusIcon from './components/PlusIcon';
import MinusIcon from './components/MinusIcon';
test('plus has two lines and minus one',()=>{const {container}=render(<><PlusIcon size={32}/><MinusIcon/></>);const icons=container.querySelectorAll('svg');expect(icons).toHaveLength(2);expect(icons[0].querySelectorAll('line')).toHaveLength(2);expect(icons[1].querySelectorAll('line')).toHaveLength(1);expect(icons[0].style.width).toBe('32px');});
