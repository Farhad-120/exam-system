interface Props {
  total: number;
  current: number;
  answers: Record<number, number>;
  setCurrent: (value: number) => void;
}

export default function QuestionPalette({
  total,
  current,
  answers,
  setCurrent,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-5">

      <h2 className="font-bold mb-5">
        Question Palette
      </h2>

      <div className="grid grid-cols-5 gap-3">

        {Array.from({ length: total }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`
            h-10 rounded

            ${
              current === index
                ? "bg-blue-600 text-white"
                : answers[index] !== undefined
                ? "bg-green-500 text-white"
                : "bg-gray-300"
            }
            `}
          >
            {index + 1}
          </button>
        ))}

      </div>

    </div>
  );
}