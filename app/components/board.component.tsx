import Cell from "./cell.component";

export const Board = ({
  cols,
  rows,
  cells,
  pos,
}: {
  cols: number;
  rows: number;
  cells: number[];
  pos: number;
}) => {
  return (
    <div className="col-span-3 lg:col-span-2">
      <div className="relative rounded-3xl bg-white border p-3 shadow-sm">
        <div
          className="grid gap-2"
          style={{
            gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${rows}, 72px)`,
          }}
        >
          {cells.map((i) => (
            <Cell key={i} index={i} isActive={i === pos} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Board;
