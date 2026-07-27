interface Props {
  question: any;
  selected: number;
  onSelect: (index: number) => void;
  number: number;
}

export default function QuestionCard({
  question,
  selected,
  onSelect,
  number,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-semibold mb-6">
        Q{number}. {question.question}
      </h2>

      <div className="space-y-4">

        {question.options.map((option: string, index: number) => (
          <button
            key={index}
            onClick={() => onSelect(index)}
            className={`w-full text-left p-4 rounded-lg border transition ${
              selected === index
                ? "bg-blue-600 text-white"
                : "hover:bg-gray-100"
            }`}
          >
            {option}
          </button>
        ))}

      </div>

    </div>
  );
}