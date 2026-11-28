// Componenten die je in elk hoofdstuk (.mdx) kan gebruiken zonder import.
import FastTab from './FastTab.astro';
import AnnotatedCode from './AnnotatedCode.astro';
import ReadCode from './ReadCode.astro';
import Answer from './Answer.astro';
import Callout from './Callout.astro';
import TryIt from './TryIt.astro';
import Figure from './Figure.astro';
import Termen from './Termen.astro';
import Quiz from './Quiz.astro';
import VsCodeMock from './VsCodeMock.astro';
import BcCardMock from './BcCardMock.astro';
import AppMap from './diagrams/AppMap.astro';
import Architecture from './diagrams/Architecture.astro';
import CalVsAl from './diagrams/CalVsAl.astro';
import Dependencies from './diagrams/Dependencies.astro';
import ObjectFamily from './diagrams/ObjectFamily.astro';
import Environments from './diagrams/Environments.astro';
import PublishFlow from './diagrams/PublishFlow.astro';
import Symbols from './diagrams/Symbols.astro';

export const mdxComponents = {
  FastTab, AnnotatedCode, ReadCode, Answer, Callout, TryIt, Figure, Termen, Quiz,
  VsCodeMock, BcCardMock,
  AppMap, Architecture, CalVsAl, Dependencies, ObjectFamily, Environments, PublishFlow, Symbols,
};
