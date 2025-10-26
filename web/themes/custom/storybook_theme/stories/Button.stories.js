import Button from '../components/button/button.twig';
import '../components/button/button.scss';

export default {
  title: 'Components/Button',
  component: Button,
  argTypes: {
    title: { control: 'text' },
    modifier: { 
      control: 'select',
      options: ['default', 'primary', 'secondary']
    },
  },
};

export const Default = {
  args: {
    title: 'Default Button',
    modifier: 'default',
  },
};

export const Primary = {
  args: {
    title: 'Primary Button',
    modifier: 'primary',
  },
};