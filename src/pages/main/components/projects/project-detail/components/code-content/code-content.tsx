import './code-content.scss';

import { CodeProps } from '../../../../../../../data/types';

export default function CodeContent({ content, language }: CodeProps) {
  return (
    <div className="code-block project-dynamic-content short-display">
      <div className="code-language">{language}</div>

      <div className="code-frame ">
        <pre>
          <code>{content.join('\n').trim()}</code>
        </pre>
      </div>
    </div>
  );
}
