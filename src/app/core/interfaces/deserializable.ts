export interface Deserializable {
    deserialize(input: unknown): this;
}