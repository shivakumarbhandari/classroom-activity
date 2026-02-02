interface CounterProps {
    count: number;
}
const Counter =({ count }: CounterProps) => {
    return(
        <div>
            <h1>Counter</h1>
            <p>{count}</p>
        </div>
    );
};
export default Counter;