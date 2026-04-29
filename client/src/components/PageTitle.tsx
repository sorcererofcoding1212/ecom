interface PageTitleProps {
  title: string;
}

export const PageTitle = ({ title }: PageTitleProps) => {
  return <div className="text-4xl text-gray-700 font-semibold text-center">{title}</div>;
};
