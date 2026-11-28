// Eenvoudige TextMate-grammar voor AL (Business Central).
// AL is niet hoofdlettergevoelig, dus elke regex gebruikt (?i).
// Dit is geen volledige grammar: ze dekt keywords, objecttypes, triggers,
// datatypes, strings, comments, attributen, properties en Rec.-calls.

const objectTypes = [
  'tableextension', 'table', 'pageextension', 'pagecustomization', 'page',
  'codeunit', 'reportextension', 'report', 'query', 'xmlport',
  'enumextension', 'enum', 'interface', 'permissionsetextension', 'permissionset',
  'profileextension', 'profile', 'controladdin', 'entitlement', 'dotnet',
];

const keywords = [
  'begin', 'end', 'if', 'then', 'else', 'case', 'of', 'repeat', 'until', 'for',
  'to', 'downto', 'do', 'while', 'foreach', 'in', 'with', 'exit', 'break',
  'var', 'local', 'internal', 'protected', 'procedure', 'trigger', 'extends',
  'implements', 'and', 'or', 'not', 'xor', 'div', 'mod', 'is', 'as', 'this',
];

const sections = [
  'fields', 'field', 'keys', 'key', 'fieldgroups', 'fieldgroup', 'layout',
  'area', 'group', 'grid', 'part', 'systempart', 'repeater', 'cuegroup',
  'actions', 'action', 'actionref', 'separator', 'dataset', 'dataitem', 'column',
  'requestpage', 'labels', 'value', 'elements', 'schema', 'textelement',
  'tableelement', 'fieldelement', 'fieldattribute', 'rendering', 'addfirst',
  'addlast', 'addafter', 'addbefore', 'modify', 'moveafter', 'movebefore',
  'movefirst', 'movelast', 'views', 'view', 'filter', 'usercontrol',
];

const types = [
  'Record', 'Code', 'Text', 'Integer', 'Decimal', 'Date', 'Time', 'DateTime',
  'Boolean', 'Option', 'Enum', 'Guid', 'BigInteger', 'Duration', 'Label',
  'JsonObject', 'JsonArray', 'JsonToken', 'JsonValue', 'HttpClient',
  'HttpRequestMessage', 'HttpResponseMessage', 'HttpContent', 'HttpHeaders',
  'List', 'Dictionary', 'Codeunit', 'Page', 'Report', 'Query', 'XmlPort',
  'Interface', 'ErrorInfo', 'Blob', 'Media', 'MediaSet', 'RecordRef', 'FieldRef',
  'KeyRef', 'RecordId', 'TextBuilder', 'InStream', 'OutStream', 'Char', 'Byte',
  'Dialog', 'Notification', 'SecretText', 'TestPage', 'TestRequestPage',
  'Variant', 'DateFormula', 'TableFilter', 'FilterPageBuilder', 'Version',
  'ModuleInfo', 'SessionSettings', 'XmlDocument', 'XmlElement', 'XmlNode',
];

const words = (list) => `(?i)\\b(${list.join('|')})\\b`;

export default {
  name: 'al',
  scopeName: 'source.al',
  displayName: 'AL',
  aliases: ['AL'],
  patterns: [
    { include: '#comments' },
    { include: '#strings' },
    { include: '#attributes' },
    { include: '#quoted' },
    { include: '#numbers' },
    { include: '#object-declaration' },
    { include: '#trigger' },
    { include: '#constants' },
    { include: '#builtins' },
    { include: '#keywords' },
    { include: '#sections' },
    { include: '#types' },
    { include: '#properties' },
    { include: '#calls' },
    { include: '#operators' },
  ],
  repository: {
    comments: {
      patterns: [
        { name: 'comment.line.double-slash.al', match: '//.*$' },
        { name: 'comment.block.al', begin: '/\\*', end: '\\*/' },
      ],
    },
    strings: {
      patterns: [
        {
          name: 'string.quoted.single.al',
          begin: "'",
          end: "'(?!')",
          patterns: [{ name: 'constant.character.escape.al', match: "''" }],
        },
      ],
    },
    quoted: {
      // "Customer No." en andere identifiers tussen dubbele quotes
      name: 'variable.other.quoted.al',
      match: '"[^"\\n]*"',
    },
    attributes: {
      // [EventSubscriber(...)], [IntegrationEvent(false, false)], [TryFunction]
      match: '(?i)^\\s*(\\[)\\s*([A-Za-z]\\w*)',
      captures: {
        1: { name: 'punctuation.definition.attribute.al' },
        2: { name: 'entity.name.tag.attribute.al' },
      },
    },
    numbers: {
      name: 'constant.numeric.al',
      match: '\\b\\d+(\\.\\d+)?[DTdt]?\\b',
    },
    'object-declaration': {
      match: `(?i)^\\s*(${objectTypes.join('|')})\\b`,
      captures: { 1: { name: 'storage.type.object.al' } },
    },
    trigger: {
      match: '(?i)\\b(trigger)\\s+(On\\w+)',
      captures: {
        1: { name: 'keyword.control.al' },
        2: { name: 'entity.name.function.trigger.al' },
      },
    },
    constants: {
      name: 'constant.language.al',
      match: '(?i)\\b(true|false)\\b',
    },
    builtins: {
      // Rec., xRec., CurrPage., CurrReport. en veelgebruikte globale functies
      patterns: [
        { name: 'variable.language.al', match: '(?i)\\b(Rec|xRec|CurrPage|CurrReport|CurrFieldNo|CurrXMLport)\\b' },
        {
          name: 'support.function.al',
          match: '(?i)\\b(Message|Error|Confirm|StrMenu|StrSubstNo|Format|Evaluate|CalcDate|Today|WorkDate|Time|CurrentDateTime|UserId|CompanyName|TenantId|Round|Abs|StrLen|CopyStr|DelChr|UpperCase|LowerCase|IncStr|Clear|ClearAll|Commit|GuiAllowed|Sleep|FieldError|TestField|Session)\\b(?=\\s*\\()',
        },
      ],
    },
    keywords: {
      name: 'keyword.control.al',
      match: words(keywords),
    },
    sections: {
      name: 'keyword.other.section.al',
      match: `(?i)\\b(${sections.join('|')})\\b(?=\\s*(\\(|$|\\{))`,
    },
    types: {
      name: 'support.type.al',
      match: words(types),
    },
    properties: {
      // Caption = 'Klant'; PageType = Card;  (niet :=)
      match: '(?i)^\\s*([A-Za-z]\\w*)\\s*(=)(?!=)',
      captures: {
        1: { name: 'support.variable.property.al' },
        2: { name: 'keyword.operator.assignment.al' },
      },
    },
    calls: {
      // Customer.Get(...), Rec.SetRange(...), SalesLine.FindSet()
      match: '(\\.)\\s*([A-Za-z]\\w*)\\s*(?=\\()',
      captures: {
        1: { name: 'punctuation.accessor.al' },
        2: { name: 'entity.name.function.al' },
      },
    },
    operators: {
      name: 'keyword.operator.al',
      match: '(:=|\\+=|-=|\\*=|/=|<>|<=|>=|\\.\\.|::|[=<>+\\-*/])',
    },
  },
};
