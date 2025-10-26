export default {
  title: 'Example/Button',
  argTypes: {
    label: { control: 'text' },
  },
};

export const Primary = {
  args: {
    label: 'Button',
  },
  render: (args) => {
    return `<button style="background: blue; color: white; padding: 10px; border: none; border-radius: 4px;">${args.label}</button>`;
  },
};
