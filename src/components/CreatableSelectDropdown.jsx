import React from 'react';
import CreatableSelect from 'react-select/creatable';
import { components } from 'react-select';
import { Trash2 } from 'lucide-react';

const Option = (props) => {
  const { data, selectProps } = props;
  return (
    <components.Option {...props}>
      <div className="flex justify-between items-center w-full">
        <span>{props.label}</span>
        {data.__isNew__ ? null : (
          <button
            type="button"
            className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20"
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              if (selectProps.onDeleteOption) {
                selectProps.onDeleteOption(data);
              }
            }}
          >
            <Trash2 size={14} />
          </button>
        )}
      </div>
    </components.Option>
  );
};

export const CreatableSelectDropdown = React.forwardRef(({
  label,
  error,
  helperText,
  required,
  onDeleteOption,
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <CreatableSelect
        ref={ref}
        components={{ Option }}
        onDeleteOption={onDeleteOption}
        classNames={{
          control: (state) => `
            !min-h-[44px] !rounded-lg !border-2 !shadow-none transition-colors duration-200
            ${error ? '!border-red-500' : '!border-gray-200 dark:!border-gray-700'}
            ${state.isFocused ? '!border-primary-500 dark:!border-primary-500' : ''}
            !bg-white dark:!bg-gray-800
          `,
          menu: () => '!bg-white dark:!bg-gray-800 !border !border-gray-200 dark:!border-gray-700 !shadow-lg !rounded-lg !mt-1',
          option: (state) => `
            !cursor-pointer
            ${state.isFocused ? '!bg-gray-100 dark:!bg-gray-700 text-gray-900 dark:text-white' : '!bg-transparent text-gray-700 dark:text-gray-300'}
            ${state.isSelected ? '!bg-primary-50 dark:!bg-primary-900 !text-primary-600 dark:!text-primary-400' : ''}
          `,
          singleValue: () => '!text-gray-900 dark:!text-white',
          input: () => '!text-gray-900 dark:!text-white',
          placeholder: () => '!text-gray-400 dark:!text-gray-500',
        }}
        styles={{
          control: (base) => ({ ...base, backgroundColor: 'transparent', borderColor: 'transparent', '&:hover': { borderColor: 'transparent' } }),
          menu: (base) => ({ ...base, backgroundColor: 'transparent' }),
        }}
        {...props}
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      {helperText && !error && <p className="text-gray-500 text-sm mt-1">{helperText}</p>}
    </div>
  );
});

CreatableSelectDropdown.displayName = 'CreatableSelectDropdown';
