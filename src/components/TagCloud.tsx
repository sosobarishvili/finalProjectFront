import React from "react";

interface Props {
  tags: string[];
  onClick?: (tag: string) => void;
}

const TagCloud: React.FC<Props> = ({ tags, onClick }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          onClick={() => onClick?.(tag)}
          className="cursor-pointer px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
        >
          #{tag}
        </span>
      ))}
    </div>
  );
};

export default TagCloud;
